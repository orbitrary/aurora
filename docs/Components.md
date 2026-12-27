# Documentation components

To [publish an API reference](#publish-an-api-on-one-page), you need only Grav and Aurora. To add components inside Markdown, enable **Shortcode Core 6** with its stack parser. Leave Twig processing off in page content.

Try `Press [kbd]Enter[/kbd] to continue.` in a paragraph. Save and open the page. If you see the brackets, check that Shortcode Core is active and `parser: stack` is set in its configuration. Keep shortcodes outside backticks and fenced code blocks. If a tag produces unexpected output, check for a site definition with the same name. Site definitions take precedence.

In **Editor Pro**, choose **Aurora** in the shortcode picker. Add tabs, steps or panels inside their group with the add button. In a plain Markdown editor, place block tags on separate lines with blank lines around their content.

| Reader task | Component |
| --- | --- |
| Recognise a key, term or unit | [Inline formatting](#format-part-of-a-paragraph) |
| Choose a platform or configuration | [Tabs](#show-alternatives) |
| Follow instructions in order | [Steps](#describe-a-procedure) |
| Open individual answers | [Accordion panels](#group-related-questions) |
| Locate files | [File tree](#draw-a-file-tree) |
| Identify an action or a subject | [Icons](#insert-icons-in-text) or [artwork](#include-artwork) |

## Format part of a paragraph

In Editor Pro, open **Aurora → Font** to select a [bundled family](../assets/fonts/families.json) or a theme role. **Keyboard key**, **Abbreviation** and **Keep together** are in the same group. For text colour, use the existing **Color** entry in Shortcode Core. Its field accepts a role, a CSS colour name or a hex value. The colour picker writes a six-digit hex value.

~~~markdown
Use [font="Sora"]Sora[/font] or [font=%mono]the site's code font[/font].
Choose [color=%accent]the palette accent[/color] or [color=#000099]a fixed blue[/color].
Combine [color=%text-accent][font=%heading]two roles[/font][/color].
Press [kbd]Ctrl[/kbd] + [kbd]P[/kbd] to print.
A [abbr="Portable Document Format"]PDF[/abbr] is available.
The station is [nowrap]12.5 km[/nowrap] away.
~~~

- A leading `%` follows the active theme and its overrides. Use `%sans`, `%heading`, `%heading-hero`, `%serif` or `%mono` for text. A family name such as `IBM Plex Mono` stays fixed. A custom site family is available through the role that uses it.
- A [colour role](../css/color-roles.json) such as `%accent` uses `--color-accent`. For prose prefer `%text-accent`, which is tuned for legibility across palettes. Check fixed colours in both brightness modes and in print. Unknown roles and unknown font names leave the text unstyled.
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

Use at least two panels. A single panel stays visible without a tab bar. Select a tab with the pointer or move between tabs with the left and right arrow keys. Home and End select the first and last tabs. Readers without JavaScript see all panels in order. The print layout also shows both alternatives.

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

Each section opens independently. Set `open="true"` for a section that should start expanded. To [link directly to a section](Navigation.md#set-up-the-documentation-reader), put a heading in its content. This also works inside tabs.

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

## Insert icons in text

Use `[ti=home]` for the local Tabler webfont and `[orb-icon=home]` for an Aurora SVG. Both work in a sentence without a closing tag. Use the icon name without the `ti-` class prefix or a file extension. No page Twig or sandbox changes are needed.

~~~markdown
Go to [ti=home] Home or open [orb-icon=rocket] Projects.
[ti=brand-github label="GitHub"]
[orb-icon id="home" label="Home" /]
~~~

Leave out `label` when the adjacent text already explains the icon. Add a short label if the icon conveys meaning on its own. Unknown names render nothing. The SVG tag uses the same trusted [site and theme icons](Artwork.md) as the page editor. Shortcodes cannot supply file paths or markup.

In **Editor Pro → Aurora**, choose **Tabler icon** and start typing to see matching names and a preview. **Icon** lists the localised SVG choices. The editor can also write `[ti id="home" /]` and `[orb-icon id="home" /]`.

Templates can use the webfont without Shortcode Core. For example, place `<span class="ti ti-home" aria-hidden="true"></span>` next to the word Home. The [bundled stylesheet](../assets/fonts/tabler-icons/tabler-icons.css) defines the available classes.

## Include artwork

Choose a drawing in [Browse artwork](Artwork.md#browse-previews-in-admin-2) and copy its ID, or use a trusted [site addition](Artwork.md). Replace `/blog` with the destination for your state’s action.

~~~markdown
[orb-icon id="home" /]

[orb-art id="flight-shuttlecraft" /]

[orb-hero id="veil-lagoon" /]

[orb-state id="empty" action="Read the journal" url="/blog" /]
~~~

## Publish an API on one page

Create `user/pages/02.docs/03.api/api-collection.md` under a [manual](Versions.md) and add a short introduction. The [example collection](examples/pages/02.docs/03.api/) shows an endpoint on the collection page and another with its own URL.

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
