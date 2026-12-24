# Panoramas

Each entry in the [panorama catalogue](../catalog/hero.json) has a stable `id`, a light drawing in `path` and a night drawing in `dark`. Titles, categories and alternative text are available in English and German. To add your own trusted pair without a Node.js build, follow [Site artwork](Artwork.md).

## Choose a panorama

Use **Panorama** in the editor for a standard page, blog, article or hero module. The example below places live text over [Starlight lagoon](../assets/hero/veil/lagoon-light.svg). Aurora switches to the [night drawing](../assets/hero/veil/lagoon-dark.svg) when the mode changes.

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

On a standard page, blog or article, supply an image choice, title, description or eyebrow to display a hero. A configured home panorama also activates the hero on the home page. The action appears when both its label and URL are present.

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

Start with one visible relationship. The star and reflection in [Starlight lagoon](../assets/hero/veil/lagoon-light.svg) connect the sky to the water. In [The crossing](../assets/hero/flight/gate-dark.svg), a wake leads the eye through the gate. In [Sailing the Milky Way](../assets/hero/charts/ship-dark.svg), the bow cuts a furrow into the nebula. Give each new panorama a similarly specific composition.

- Draw the entire 1200 × 440 frame. Keep the area from the top left to `(580, 315)` quiet for a two-line heading. Keep text in the page markup.
- Use the horizon, foreground, light and negative space to connect the subject to its setting. Draw the scene around its subject. Avoid placing interchangeable icons on a repeated background.
- Use violet and blue shapes, a restrained star field and simple geometric silhouettes. A spacecraft should remain recognisable at a glance. Leave product names, logos and mascots out of Aurora scenes.
- Compose a light and dark drawing with the same focal point. Check the horizon, reflections and silhouette in both modes. Keep the subject visible on narrow screens.
- Give **every panorama** one subtle, seamless loop. Choose a meaningful detail, such as light passing across a reflection. Keep the drawing complete at rest. The site-wide setting controls playback.

## Edit a bundled drawing

Find the ID in the catalogue. The scene sources in [tools/hero](../tools/hero/) are grouped by subject.

| File | Subjects |
| --- | --- |
| `light.cjs` | Nebulae, light and seasons |
| `voyage.cjs` | Flight, signals and places |
| `wild.cjs` | Plants, animals and minerals |
| `diagrams.cjs` | Sky charts, instruments and waves |
| `horizons.cjs` | Worlds, weather and distances |
| [scenes/](../tools/hero/scenes/) | Additional drawings for each of the fifteen categories, grouped by category ID |

For example, find `relay-reflector-floe` in [scenes/relay.cjs](../tools/hero/scenes/relay.cjs). These files use a 600 × 220 grid. The [scene helpers](../tools/hero/glint-ink.cjs) scale the drawing to the full frame and group the moving details. Pass the loop duration in seconds to `scene`.

Edit the source geometry and its English and German descriptions. Bind a motion preset from [output.cjs](../tools/hero/output.cjs) to a named group with no fixed transform. Keep the layer and timing consistent across modes. Follow the [loop checks](Motion.md#check-a-loop).

Run the following from the Aurora directory for a single existing scene. Substitute its ID for `veil-lagoon`.

~~~sh
node tools/hero/build.cjs --only veil-lagoon
node tools/system/artwork.cjs
node tools/hero/check.cjs
php tools/tests/motion.php
~~~

The targeted export updates the pair and its catalogue entry. To include a new scene from the source files, omit `--only veil-lagoon`. The artwork command exports the catalogue text as Grav translations. Append `--check` to either builder to compare outputs without writing. After installing the changes, run `php bin/grav clearcache` from the Grav root to refresh the editor choices.

## Use the artwork outside the theme

The files have explicit fallback colours for isolated images and print. For motion and palette inheritance, embed trusted catalogue markup inline and add `hero-motion` to an ancestor. Preserve the style element and data attributes. Use `alt` or `alt_de` from the catalogue when the image conveys information. Keep the drawing still in print and when the visitor prefers reduced motion.

[Back to Aurora](../README.md)
