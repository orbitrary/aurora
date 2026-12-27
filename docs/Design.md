# Colours and typography

Choose **Identity → Palette** in Aurora’s settings, save and open a page in both light and dark modes. Each of the [21 palettes](../dev/catalog/colors.json) supplies both sets of colours. Visitors can change brightness when `allow_mode` is enabled.

Choose [local fonts](#choose-local-fonts) separately for body text, headings and code. To give one part of the site a different look, [set the palette on a section](#give-a-section-its-own-colours). Use [individual overrides](#adjust-individual-settings) for colours and sizes that should apply everywhere.

## Set a site default

Add the following to `user/config/themes/aurora.yaml` to start with the Aurora palette and follow the visitor’s system settings.

~~~yaml
palette: aurora
mode: system
allow_mode: true
profile: standard
~~~

Choose `light` or `dark` for a fixed initial mode. With the brightness switch enabled, the browser remembers the visitor’s selection locally. Disable `allow_mode` to use the configured mode regardless of a saved selection.

## Give a section its own colours

Choose **Star atlas** on the section page or add this front matter. The ID stays the same in every language.

~~~yaml
---
title: Observation guide
orb:
  palette: sternatlas
  inherit_palette: true
  profile: reading
---
~~~

Descendants use the nearest inherited palette. Use `inherit_palette: false` to change this page alone. Set `orb.palette: default` on a page to return to the site palette. An empty palette field follows the surrounding section. The typography profile applies to the page’s article text.

## Adjust individual settings

Merge the keys you want into the existing `overrides` block in `user/config/themes/aurora.yaml`. These settings affect every palette on screen. For example, if you only want a different hero font, keep `overrides.fonts.heading-hero` and leave out the colour, width, radius and scale settings.

~~~yaml
overrides:
  light:
    primary: '#6943CE'
    on-primary: '#FFFFFF'
  dark:
    primary: '#B89FFF'
    on-primary: '#17112E'
  fonts:
    sans: Nunito Sans
    heading-hero: Space Grotesk
  width: 75
  radius: 12
  scale: 100
~~~

Use quoted six-digit hex values. When you change a fill, check its corresponding foreground, such as `on-primary`. Check text, links, focus outlines and controls on each surface in both modes. The width range is 35–112 rem, the corner radius range is 0–48 px and the type scale range is 85–140 percent.

## Work with text

Aurora uses Nunito Sans for body text and headings, Space Grotesk for hero titles, Cormorant Garamond for quotations and IBM Plex Mono for code. Use the `standard`, `reading` or `compact` profile to adjust article spacing and size. For custom templates, apply `orb-prose` to the article and use `not-prose` around components with independent styling.

### Choose local fonts

In **Customisation**, choose a family separately for body text, headings, hero titles, quotations and code. **Theme default** restores the original stack. Default headings follow the body font. **Logos and icons → Logo font** offers the same families plus **Theme heading**. An image wordmark keeps its own lettering.

| Use | Bundled families |
| --- | --- |
| Body and interface text | Atkinson Hyperlegible Next, Carlito, Noto Sans, Nunito Sans, Source Sans 3 |
| Display and headings | Bricolage Grotesque, Silkscreen, Sora, Space Grotesk |
| Serif text | Cormorant Garamond, Literata, Noto Serif |
| Code | IBM Plex Mono, JetBrains Mono |

Carlito is metrically compatible with Calibri. Each selector offers the full list. **Custom** reveals a field for one family name, up to 72 letters, digits, spaces, hyphens or underscores. Supply the face in your own local CSS or use an installed font. The theme never fetches a font by name. Switching back to a preset ignores a saved custom name.

In YAML, use family names directly under `overrides.fonts`. For a custom logo set `brand_font: ':custom'` and `brand_font_custom: Example Sans`. For an inline change in Markdown, see [Format part of a paragraph](Components.md#format-part-of-a-paragraph).

### Choose the emoji face

**Customisation → Emoji font** applies independently to the text styles, logo text and inline font changes. The selected face comes after the preferred text face and before generic system fallbacks. Ordinary numbers stay in the text face. The browser may use system glyphs for some emoji sequences.

| `emoji_font` | Face | Loading behaviour |
| --- | --- | --- |
| `sav` | SavEmojis Color | Default. One 1.12 MB WOFF2 with COLR and OpenType SVG |
| `color` | Noto Color Emoji | The browser selects one WOFF2, either COLRv1 (2.00 MB) or OpenType SVG (3.78 MB) |
| `noto` | Noto Emoji | Monochrome subsets loaded as needed |
| `mona` | Mona12 Color Emoji | One 187 KB WOFF2 with COLRv0. Pixel art is sharpest at multiples of 12 px |

Choosing an emoji font in settings is enough. You can keep your preferred body font. Browsers request a font when they need a character in its declared range. Some symbols, including a check mark, can trigger that request even in plain text. The colour options fall back to Noto Emoji when the browser lacks a supported colour format. The [font directory](../assets/fonts/) contains local WOFF2 files and licence notices. All bundled text and emoji families use the SIL Open Font License 1.1. The separate MIT-licensed Tabler webfont is always available. Its local WOFF2 subsets load as icons are used. See [inline icons](Components.md#insert-icons-in-text).

### Print

The [paper palette](../css/parts/paper.css) and [print styles](../css/parts/print.css) keep printed pages independent of the screen mode. Preview the output at the intended paper size. The artwork uses RGB colours.

## Use CSS variables or Tailwind utilities

For local CSS, set `custom_css: 'user://assets/site.css'` in the theme configuration and put the stylesheet in `user/assets/site.css`. Aurora loads this file after its own styles. Use the public aliases to follow the active palette.

~~~css
.observation {
  background: var(--color-background-secondary);
  color: var(--color-text-primary);
  border-inline-start: 0.25rem solid var(--color-primary);
}
~~~

| Role | CSS alias | Tailwind utilities |
| --- | --- | --- |
| Brand and action | `--color-primary`, `--color-accent` | `bg-primary`, `text-on-primary`, `bg-accent` |
| Text | `--color-text-primary`, `--color-text-secondary`, `--color-text-tertiary` | `text-ink`, `text-muted`, `text-subtle` |
| Links | `--color-text-accent` | `text-link` |
| Surfaces | `--color-background-primary`, `-secondary`, `-tertiary`, `-accent` | `bg-canvas`, `bg-surface`, `bg-inset`, `bg-highlight` |
| Families | `--font-sans`, `--font-serif`, `--font-mono`, `--font-heading`, `--font-heading-hero` | `font-sans`, `font-serif`, `font-mono`, `font-heading`, `font-heading-hero` |
| Sizes | `--text-primary`, `--text-secondary`, `--text-tertiary`, `--text-accent`, `--text-special`, `--text-prose` | `text-body`, `text-label`, `text-caption`, `text-lead`, `text-hero`, `text-prose` |

Brand, text and background roles each have `primary`, `secondary`, `tertiary` and `accent` values. The `-lighter` and `-darker` suffixes mix in 25% white or black in sRGB. To change inline drawings and components together, use theme overrides or the underlying `--orb-` properties.

The document root carries `data-orb-theme` for the palette and the `dark` class for brightness. The [Tailwind entry point](../css/site.css) registers palette variants and the dark variant. Examples include `sternatlas:bg-primary` and `dark:bg-surface`.

## Rebuild styles when changing the theme

Aurora includes [compiled CSS](../build/css/site.css). Changing site settings requires no compilation. Rebuild when adding utility classes, changing source CSS or regenerating the design tokens.

With the Tailwind4 plugin installed, run `php bin/plugin tailwind4 compile aurora` in the Grav root. The [theme configuration](../aurora.yaml) defines the sources and [dynamic class list](../available-classes.md).

For a local Node.js build, run `npm ci` followed by `npm run build` in the Aurora directory. Use `npm run watch` while editing on a system with file event support. The same commands apply to the extracted theme and a source checkout.

If the watcher stops with `Error starting FSEvents stream` on macOS, run `npm run build` after saving your changes. The single build works without a file watcher. Refresh the page to check the new stylesheet.

To change the design system itself, use a source checkout. Edit [basis.json](../dev/palette/basis.json) or [palettes.json](../dev/palette/palettes.json), then run `npm run palette` before compiling. Check the generated CSS and catalogue alongside your source changes.

[Back to Aurora](../README.md)
