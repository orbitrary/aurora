# Publish multiple manuals and editions

For a single manual, start with `docs.md` and a `doc.md` child for each article. Add a version menu when you publish a second edition. Each manual can have its own set of editions.

Keep the same chapter URL below each edition, even if you change the page title. For example, `/guide/v1/setup` can switch directly to `/guide/v2/setup`. If you rename the second path to `/guide/v2/install`, the link tells readers the chapter is unavailable and opens the start page of v2.

## Choose a version layout

Use an [explicit list](Setup.md#version-a-manual) when the latest edition lives at an unversioned route, release names need custom labels, or a link goes to another site. The first valid entry is current. Put the list on the nearest shared documentation ancestor or repeat it on separate edition roots.

For a landing page with numbered editions underneath, enable **Discover version folders** on that page. For example, put the following in `user/pages/03.guide/docs.md`.

~~~markdown
---
title: Field guide
orb:
  docs_root: /guide
  auto_versions: true
  redirect_unversioned: true
---

Choose a release from the version menu.
~~~

Add the following files below `user/pages/`, each with a title and content. For a translated site, add the language suffix before `.md`, for example `doc.de.md`.

| Page | Purpose |
| --- | --- |
| `03.guide/01.v2/docs.md` | Current edition |
| `03.guide/01.v2/01.setup/doc.md` | Current setup instructions |
| `03.guide/02.v1/docs.md` | Previous edition |
| `03.guide/02.v1/01.setup/doc.md` | Previous setup instructions |

Discovery considers published, routable documentation children with a lowercase `v` followed by one to three numeric components, such as `v2`, `v2.1` and `v2.1.3`. Grav's folder ordering prefixes do not affect the version order. Aurora sorts numerically, newest first. An edition root can be hidden from the site menu. Keep the chapter path visible.

An explicit `orb.versions` list takes precedence over discovery on the same page. For a separate manual nested inside this tree, set its own `orb.docs_root` and give it its own version settings. The parent manual's sidebar and pager omit that branch.

## Handle missing routes

**Redirect unversioned paths** is optional. With the example above, a request to `/guide/setup` redirects to `/guide/v2/setup` with HTTP 302. A temporary redirect lets a future release take over that URL. Grav retains the active language and the query string.

Only missing GET and HEAD routes can redirect. Existing pages retain their URLs. A missing chapter in an explicitly requested edition stays missing. The first edition must be local and below the manual's route. Missing, hidden or unpublished target chapters leave the request to Grav's error handling.

## Configure defaults

Use **Documentation** in the active theme's settings or set these keys in its configuration file.

~~~yaml
docs_auto_versions: false
docs_redirect: false
docs_scoped_search: true
~~~

`docs_auto_versions` enables discovery for documentation roots using the `docs` template. A local `orb.auto_versions` or `orb.redirect_unversioned` setting can override the default on the manual. Leave the field at **Inherit** to follow the site setting. Keep [site-wide version lists](Setup.md#version-a-manual) for a single manual.

## Search one edition

Aurora uses the complete route of the edition root as its search scope. For example, `/field/v1` and `/lab/v1` stay separate even though both are called `v1`. A landing page above version folders searches the latest local edition. A manual without versions uses its own root. A search from a general content page remains site-wide.

- **SimpleSearch** submits the query and `orb_scope` using a GET form. The results page keeps that scope when the reader refines the query. **Search the entire site** repeats the query without the scope. The plugin still controls indexing choices, permissions and matching.
- **YetiSearch Pro** receives the scope through its document build event for each indexed page or chunk. Both modal variants send an exact filter for `metadata.orb_scope`. Rebuild the pages index with the theme active after installation or changes to project routes, editions or membership. Clearing Grav's cache alone does not update this index.
- Other [search providers](PLUGINS.md#choose-a-search-provider) retain their existing behaviour. Set `docs_scoped_search: false` for site-wide searches throughout the manuals. A search scope controls relevance only. Apply access rules in Grav and the search provider.

## Verify the behaviour

Open `/guide/v1/setup` and choose `v2`. You should land at `/guide/v2/setup`. Open `/guide/setup` directly to check the optional redirect.

To check the active provider, put a unique test phrase in both setup pages and in a second project. Search from each edition and then from the home page. Check the version links and the search results in both languages. Verify that a missing path such as `/guide/v1/unknown` still returns a 404.

From an Aurora source checkout, run `php dev/tests/versions.php /path/to/grav` to check edition matching and redirects with synthetic manuals.
