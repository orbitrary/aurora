# Panoramas

For an illustrated page heading, choose **Panorama → Browse artwork** in [Admin 2](Artwork.md#browse-previews-in-admin-2). Preview both modes, then check the crop on a narrow screen. To use your own image, [upload a photograph](#use-a-photograph-or-custom-svg) or [install a trusted pair of SVGs](Artwork.md).

Aurora includes 300 panoramas in 15 categories. Here are three examples from the [catalogue](../dev/catalog/hero.json). Use the same ID for both drawings.

| Scene | ID | Light and dark drawings |
| --- | --- | --- |
| Plumes of ice | `places-terrace-observatory` | [Light](../images/hero/places/terrace-observatory-light.svg) · [Dark](../images/hero/places/terrace-observatory-dark.svg) |
| Buried in stardust | `places-tidal-station` | [Light](../images/hero/places/tidal-station-light.svg) · [Dark](../images/hero/places/tidal-station-dark.svg) |
| Comet cup | `flora-violet-canopy` | [Light](../images/hero/flora/violet-canopy-light.svg) · [Dark](../images/hero/flora/violet-canopy-dark.svg) |

## Choose a panorama

Set `hero` in the front matter of a standard page, blog, article or hero module. The example below places live text over [Starlight lagoon](../images/hero/veil/lagoon-light.svg). Aurora switches to the [night drawing](../images/hero/veil/lagoon-dark.svg) when the mode changes.

~~~yaml
---
title: Evening observations
hero:
  art: veil-lagoon
  kicker: Field notes
  title: Where the water meets the sky
  body: Look for the brightest reflection in the shallows.
  action: Read the guide
  url: /docs
---
~~~

| Editor choice | `hero.art` | Result |
| --- | --- | --- |
| Named panorama | A panorama ID | Uses both mode-specific drawings. |
| Automatic | Leave empty | Uses `home_hero` on the home page when set, then `default_art` for a visible hero. |
| Text only | `-text` | Keeps the heading and any description or action. |
| Page image | `-media` | Loads `hero.image` from page media. A missing file leaves a text hero. |
| Hide hero | `-off` | Removes the entire section. |

If **Automatic** leaves the page without a hero, enter a title, description or kicker. Setting `default_art` chooses the drawing when a hero appears. Setting `home_hero` also displays a hero on the home page. An action needs both a label and a URL, and cannot activate a hero on its own.

## Use a photograph or custom SVG

Upload the image to the page’s media folder first. Select **Page image**, choose the filename and describe any information the image conveys. Leave the alternative text empty for decoration.

~~~yaml
hero:
  art: '-media'
  image: shore.webp
  alt: Two observation posts facing the eastern shore.
~~~

Page media loads through an `img` element. It retains its own colours. See [SVG motion](Motion.md) for the limits of controlling separate image files. In the built-in panorama, the title and description carry the meaning and the decorative layer is hidden from assistive technology.

## Design a scene

Start with one visible relationship. The star and reflection in [Starlight lagoon](../images/hero/veil/lagoon-light.svg) connect the sky to the water. In [The crossing](../images/hero/flight/gate-dark.svg), a wake leads the eye through the gate. In [Sailing the Milky Way](../images/hero/charts/ship-dark.svg), the bow cuts a furrow into the nebula. Give each new panorama a similarly specific composition.

- Draw the entire 1200 × 440 frame. Keep the area from the top left to `(580, 315)` quiet for a two-line heading. Keep text in the page markup.
- Use the horizon, foreground, light and negative space to connect the subject to its setting. Draw the scene around its subject. Avoid placing interchangeable icons on a repeated background.
- Use violet and blue shapes, a restrained star field and simple geometric silhouettes. A spacecraft should remain recognisable at a glance. Leave product names, logos and mascots out of Aurora scenes.
- Compose a light and dark drawing with the same focal point. Check the horizon, reflections and silhouette in both modes. Keep the subject visible on narrow screens.
- Give **every panorama** one subtle, seamless loop. Choose a meaningful detail, such as light passing across a reflection. Keep the drawing complete at rest. The site-wide setting controls playback.

## Edit a bundled drawing

Find the ID in the catalogue and follow its `path`. For `images/hero/veil/lagoon-light.svg`, look up `[lagoon v wash]` in [plates/veil.art](../dev/hero/plates/veil.art). A matching section determines the final layer order in both modes. The scene registration supplies the bilingual captions and any retained geometry. A scene without a matching section uses its registered drawing directly.

| File | Subjects |
| --- | --- |
| [plates/](../dev/hero/plates/) | Final compositions on a 600 × 220 grid, grouped by the folder in the asset path |
| `light.cjs` | Nebulae, light and seasons |
| `voyage.cjs` | Flight, signals and places |
| `wild.cjs` | Plants, animals and minerals |
| `diagrams.cjs` | Sky charts, instruments and waves |
| `horizons.cjs` | Worlds, weather and distances |
| [scenes/](../dev/hero/scenes/) | Additional drawings for each of the fifteen categories, grouped by category ID |

For example, `relay-reflector-floe` combines [the registered scene](../dev/hero/scenes/relay.cjs) with the `reflector-floe` section in [relay.art](../dev/hero/plates/relay.art). Check both files before reordering groups.

### Read a composition

The header contains the slug, the palette key `v` and a motion preset. The [compositor](../dev/hero/plates/compose.cjs) reads marks in drawing order, one per line or separated by a vertical bar. The grid doubles to 1200 × 440 on export.

| Example | Meaning |
| --- | --- |
| `=0:3`, `=3`, `=4:` | Keep the first three top-level shapes or groups, the fourth alone, or all from the fifth onwards. Indices start at zero and the upper bound is exclusive. The background is separate. |
| `=6 10 -6 .97` | Move layer 6 by 10 units horizontally and −6 vertically, with a scale of 0.97. A final angle is optional. |
| `pM350 150L380 140L400 170Z`, `p1M350 150L380 140` | Use a colour key and an SVG path for a surface, or insert a stroke width for a line. See [ink.cjs](../dev/hero/plates/ink.cjs). |
| `@halo c 461 105 27 .17` | Call a [drawing helper](../dev/hero/plates/motifs.cjs) with colour keys or numbers. |
| `?`, `!`, `^60 ` | Limit a mark to day or night, or set its opacity to 60%. |
| `~`, `+` | Apply the header's motion to a mark or follow the first moving layer of the registered drawing. Join marks with `&` to group them. |

Edit the source geometry and its English and German descriptions. Bind a motion preset from [output.cjs](../dev/hero/output.cjs) to a named group with no fixed transform. Keep the layer and timing consistent across modes. Follow the [loop checks](Motion.md#check-a-loop).

### Export the drawing

Run the following from the Aurora directory for a single existing scene. Substitute its ID for `veil-lagoon`.

~~~sh
node dev/hero/build.cjs --only veil-lagoon
node dev/system/artwork.cjs
node dev/hero/check.cjs
php dev/tests/motion.php
npm run build
~~~

The targeted export updates the pair and its catalogue entry. Register a new scene in its category and omit `--only veil-lagoon` for the first export. An `.art` section alone does not create a catalogue entry. The artwork command exports the catalogue text as Grav translations. Append `--check` to either Node.js builder to compare outputs without writing. Rebuild CSS after changing catalogue text and review the result. After installation, run `php bin/grav clearcache` from the Grav root to refresh the editor choices.

## Use the artwork outside the theme

The files have explicit fallback colours for isolated images and print. For motion and palette inheritance, embed trusted catalogue markup inline and add `hero-motion` to an ancestor. Preserve the style element and data attributes. Use `alt` or `alt_de` from the catalogue when the image conveys information. Keep the drawing still in print and when the visitor prefers reduced motion.

[Back to Aurora](../README.md)
