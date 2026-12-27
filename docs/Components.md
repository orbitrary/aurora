# Documentation components

Use [API pages](#publish-an-api-on-one-page) with Grav alone. For tabs, ordered steps, collapsible sections, file trees and artwork in Markdown, enable **Shortcode Core 6** with its stack parser. Aurora registers its templates for each request. Site definitions take precedence. Leave Twig processing off in page content.

With **Editor Pro** enabled, choose **Aurora** in the shortcode picker. Add a child to a tabs, steps or accordion group using its add button. Artwork selectors use the same localised choices as the page editor. The following examples also work in a plain Markdown editor. Place block tags on separate lines and leave a blank line around their content.

## Format part of a paragraph

Enable Shortcode Core with the stack parser. In Editor Pro, open **Aurora → Font** to select a [bundled family](../catalog/fonts.json) or a theme role. **Keyboard key**, **Abbreviation** and **Keep together** are in the same group. For text colour, use the existing **Color** entry in Shortcode Core. Its field accepts a role, a CSS colour name or a hex value. The colour picker writes a six-digit hex value.

~~~markdown
Use [font="Sora"]Sora[/font] or [font=%mono]the site's code font[/font].
Choose [color=%accent]the palette accent[/color] or [color=#000099]a fixed blue[/color].
Combine [color=%text-accent][font=%heading]two roles[/font][/color].
Press [kbd]Ctrl[/kbd] + [kbd]P[/kbd] to print.
A [abbr="Portable Document Format"]PDF[/abbr] is available.
The station is [nowrap]12.5 km[/nowrap] away.
~~~

- A leading `%` follows the active theme and its overrides. Use `%sans`, `%heading`, `%heading-hero`, `%serif` or `%mono` for text. A family name such as `IBM Plex Mono` stays fixed. A custom site family is available through the role that uses it.
- A [colour role](../catalog/color-roles.json) such as `%accent` uses `--color-accent`. For prose prefer `%text-accent`, which is tuned for legibility across palettes. Check fixed colours in both brightness modes and in print. Unknown roles and unknown font names leave the text unstyled.
- Shortcode Core owns `color`. Keep its default shortcodes enabled and leave `color` out of the exclusion list. The optional Markdown Color plugin handles its separate `{c:red}red text{/c}` notation.
- Editor Pro can write named attributes such as `[font family="Source Sans 3"]`, `[color color="%accent"]` and `[abbr title="Portable Document Format"]`. Both forms work with the stack parser. Prefer named attributes when editing quoted values repeatedly. Editor Pro 2.0.29 can add an unused `icon` attribute to a quoted shorthand on edit.
- Explain unfamiliar abbreviations in the surrounding text as well. A tooltip may be unavailable on touch screens. Keep together is intended for short units. Groups wider than the column can still break to fit.

## Show alternatives

~~~markdown
[orb-tabs]
[orb-tab title="macOS"]

Open **Terminal**.

[/orb-tab]
[orb-tab title="Linux"]

Open your preferred shell.

[/orb-tab]
[/orb-tabs]
~~~

Select a tab with the pointer or move between tabs with the left and right arrow keys. Home and End select the first and last tabs. Readers without JavaScript see all panels in order. The print layout also shows both alternatives.

## Describe a procedure

~~~markdown
[orb-steps]
[orb-step title="Select a site"]

Open the project directory.

[/orb-step]
[orb-step title="Refresh the cache"]

Run `php bin/grav clearcache` from the Grav root.

[/orb-step]
[/orb-steps]
~~~

## Group related questions

~~~markdown
[orb-accordion]
[orb-panel title="Where do pages live?" open="true"]

Store the Markdown files under `user/pages/`.

[/orb-panel]
[orb-panel title="Which languages can I use?"]

Choose the languages enabled on your site.

[/orb-panel]
[/orb-accordion]
~~~

Each section opens independently. Set `open="true"` for a section that should start expanded.

## Draw a file tree

~~~markdown
[orb-files]

user/config/site.yaml
user/pages/01.home/default.md
user/pages/02.guide/docs.md
LICENSE

[/orb-files]
~~~

Write one relative path per line, using forward slashes. Shared folders appear once. The component displays labels only and never reads the filesystem. It skips malformed paths, traversal segments and paths deeper than 32 levels.

## Include artwork

Use a catalogue ID or a trusted [site addition](Artwork.md).

~~~markdown
[orb-icon id="home" /]

[orb-art id="flight-shuttlecraft" /]

[orb-hero id="veil-lagoon" /]

[orb-state id="empty" action="Read the journal" url="/blog" /]
~~~

## Publish an API on one page

Create `user/pages/02.docs/03.api/api-collection.md` and add a short introduction.

~~~markdown
---
title: Observation API
api:
  overview: true
---

Use a project ID to list observations.
~~~

In that directory create a module named `_list/api-endpoint.md`. A leading underscore makes the folder a Grav module.

~~~markdown
---
title: List observations
anchor: list
api:
  method: GET
  path: /observations
  description: Return the current project observations.
  parameters:
    - { name: project, type: string, required: true, description: Project ID }
  response_codes:
    - { code: 200, name: OK, description: List of observations }
  request_example: |-
    GET /observations?project=sky
  response_example: |-
    [{"id": 8, "lights": 3}]
---

Results are sorted by date.
~~~

Each published API module contributes one heading and a direct link such as `#api-list`. Give each module a unique anchor starting with a letter, followed by letters, digits, underscores or hyphens. When omitted, the module slug supplies the anchor. Set `api.overview: false` on the collection to hide the overview while keeping individual anchors.

Use ordinary numbered child folders such as `01.list/api-endpoint.md` for [separate endpoint pages](Setup.md#publish-an-api-reference). They remain linked from the collection. Mixed collections support both models.

Request and response examples appear together in a tab group when both are present. Optional **CodeSh** highlights JSON and HTTP. Without it, Aurora escapes code and preserves line breaks. The API Doc Import plugin declares a Helios dependency. Aurora reads the resulting front matter directly and requires neither that importer nor another theme.
