# Add site artwork

Keep site drawings under `user/artwork/assets/` in the Grav installation. Theme updates leave this directory alone. Only give write access to people who can deploy trusted code. Aurora embeds these SVGs directly in the page and does not sanitise their contents. For uploads, use [page media](Hero.md#use-a-photograph-or-custom-svg) instead.

## Add a project identity

1. Place three reviewed SVGs at these paths, relative to the Grav root.

   ~~~text
   user/artwork/assets/hero/project/probe-light.svg
   user/artwork/assets/hero/project/probe-dark.svg
   user/artwork/assets/illustrations/project/probe.svg
   ~~~

2. Run `php bin/grav clearcache` from the Grav root. Reload the page editor.
3. On a standard page, select **Probe · project-probe** in **Panorama** and **Illustration** on the theme tab. Save the page, reopen it and check both brightness modes on the site.

The same files work with a child theme. No build, translation or catalogue edit is required. The saved front matter is portable between installations that have the files.

~~~yaml
hero:
  art: project-probe
orb:
  art: project-probe
~~~

Replace `probe` in all three names with the same slug. Use lower-case ASCII letters, digits and single hyphens between words. Keep the slug when renaming a project for display. Follow the [panorama](Hero.md), [illustration](Illustrations.md) and [motion](Motion.md) guides for dimensions, drawing style and supported animation rules.

## Browse previews in Admin 2

Open **Browse artwork** below a panorama, illustration, icon or empty state selector on the active theme's page or settings form. Search by title, series or ID, filter by source and switch between light and dark previews. Select a tile with the keyboard or pointer. The regular list includes all choices, including automatic or hidden artwork. Save and reopen the page to verify the selected ID.

The browser loads small groups of local SVG files only after you expand the picker. Previews display the source drawing in isolation. Use Grav's page preview to check the applied palette, motion and final crop. The source label identifies the winning site, child or parent drawing for each ID. If an image cannot load, you can still select its name.

Aurora enhances the API's resolved field only for the active theme. Other editors, inactive theme settings and installations without Admin 2 retain the ordinary select fields. There is no separate picker plugin. Test with Admin 2.2.38 and API 1.1.43 or a compatible version that supports custom fields from themes.

## Add or override a translation

Merge this example into `user/languages/en.yaml`. Do not add a language code at the top of a single-language file.

~~~yaml
ORB_ART:
  SITE:
    HERO:
      PROJECT_PROBE:
        TITLE: Northern passage
        ALT: A sailboat crosses the channel between snowy peaks.
    ILLUSTRATIONS:
      PROJECT_PROBE:
        ALT: A sail beneath three stars.
    IDENTITIES:
      PROJECT_PROBE:
        CATEGORY: Constellation
~~~

The project title also names the illustration and identity. The identity description defaults to the panorama's alternative text. Override individual fields with the same keys in `user/languages/de.yaml`, `user/languages/fr.yaml` or another Grav locale. For example, this German file overrides one title.

~~~yaml
ORB_ART:
  SITE:
    HERO:
      PROJECT_PROBE:
        TITLE: Nordpassage
~~~

Clear the cache after changing translations. A page uses its language, while Admin uses the editor's language. Lookups try the requested locale, its primary language and English, field by field. The picker derives a readable title from the ID when no title exists. In that case the SVG keeps its own accessible text. An explicit `ALT: ''` marks the drawing as decorative. Decorative page layers stay hidden from assistive technology. Page media descriptions and custom state text remain under the author's control.

Use `AURORA` instead of `SITE` for artwork supplied by Aurora. Child themes declare their own namespace. Convert IDs to uppercase and replace hyphens with underscores. Quote numeric keys such as `"404"`. Available fields are `TITLE`, `CATEGORY`, `ALT`, `DESCRIPTION`, `BODY` and `ACTION`. Only paths discovered on disk select files.

## How discovery works

| Collection | Path below `assets/` | ID |
| --- | --- | --- |
| `hero` | `hero/veil/lagoon-light.svg` and `hero/veil/lagoon-dark.svg` | `veil-lagoon` |
| `illustrations` | `illustrations/flight/shuttlecraft.svg` | `flight-shuttlecraft` |
| `identities` | Both panoramas and the illustration in the `project` series | `project-probe` |
| `icons` | `icons/home.svg` | `home` |
| `states` | `illustrations/states/empty.svg` | `empty` |
| `poses` | A loop and still in the directories declared by a child theme | Lower-case pose name without the file prefix |

- Aurora checks the site's artwork, the selected child and Aurora, in that order. Each collection resolves independently. A pair must be complete within one root. A single light drawing cannot shadow a complete pair. An identity record requires all three files in one root.
- Only one series directory is recognised below `hero/` or `illustrations/`. The `states` and `*-states` illustration directories are reserved. If two paths produce the same ID in a collection, the first complete entry in sorted directory and filename order wins. Avoid ambiguous names such as `a/b-c` and `a-b/c`.
- Links below the approved roots are ignored. The theme directory itself may be a symlink. Uploads and page media are outside the search path.
- Grav caches paths, palette IDs and locale codes per site and theme chain. Warm requests reuse the index. Clear the cache after adding, moving or removing files. Removing artwork leaves saved IDs unchanged. An unknown hero uses the configured default and missing illustrations are omitted.
- Palettes are separate. A palette needs light and dark rules in the selected theme's [compiled CSS](Design.md#rebuild-styles-when-changing-the-theme) with primary, accent, text and background colours. Adding a JSON record does not install a palette.

Use `orb_entry('hero', 'project-probe')` for the localised record. Use `orb_svg('hero', 'project-probe', 'dark')` for trusted inline artwork. The `aurora:` prefix bypasses site and child assets, for example `orb_svg('aurora:hero', 'veil-lagoon')`. A missing entry returns an empty array and a missing SVG returns an empty string. Inline drawings can reuse local IDs for links, ARIA labels and `url(#...)` references. Use classes for CSS selectors and avoid SMIL timing references to element IDs. Those two forms of ID reference are not rewritten when a drawing is repeated.

The animated variants follow `svg_motion`. Author loops for the supported CSS convention and check print and reduced motion.

## Maintain the bundled artwork

The drawing sources and their text live in `tools/`. Builders export SVGs and the public JSON catalogues, including the bilingual fields used outside Grav. [The translation exporter](../tools/system/artwork.cjs) derives the shipped dictionaries in `artwork/` from those records. Runtime discovery uses the files on disk. Manual drawings with distinct paths survive regeneration and remain outside the curated exports.

From the Aurora directory, run the affected drawing builder and then `node tools/system/artwork.cjs`. For a full rebuild use `npm run generate`. Run `node tools/system/artwork.cjs --check` and `node tools/tests/exports.cjs` to check translations and reproduce the exports in isolation. Keep the generated outputs with their source changes.

The [blueprint generator](../tools/system/blueprints.cjs) provides fixed choices and uses `@data-options` to merge dynamic choices before Admin translates them. Each blueprint names its theme class so inactive settings use the intended collection. Specialised layouts extend the site and system base fields via `blueprints://orb-base` to avoid inheriting removed selectors from the standard page tab. Aurora loads the shared `editor.yaml` independently of the active frontend language file so the Admin API can translate child and inactive fields. See [Maintain the forms](QA.md#maintain-the-forms) for the schema, label sources and release metadata.

[Testing](QA.md) · [Back to Aurora](../README.md)
