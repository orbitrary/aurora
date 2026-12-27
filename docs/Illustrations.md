# Illustrations and icons

To place a drawing above the text, use the page’s **Illustration** field. To place it in a specific paragraph, use `[orb-art id="flight-shuttlecraft" /]` with [Shortcode Core](Components.md#include-artwork). For an action such as a Home link, use an [inline icon](Components.md#insert-icons-in-text) beside the label.

Find IDs with [Browse artwork](Artwork.md#browse-previews-in-admin-2) or in the [illustration](../dev/catalog/illustrations.json) and [icon](../dev/catalog/icons.json) catalogues. You can also [add your own trusted SVGs](Artwork.md) without a build.

## Place a drawing

On a default page, choose **Illustration** in the editor or add `orb.art` in front matter. The drawing appears above the article.

~~~yaml
---
title: A shuttle in orbit
orb:
  show_title: true
  art: flight-shuttlecraft
---
~~~

On an article (`item.md`), set `illustration` at the top level. A hero or a valid cover takes priority on the article page. In a [text module](examples/pages/04.modules/_desk/text.en.md), set `illustration`, choose `side: left` or `side: right` and describe meaningful artwork with `alt`. A valid page image in `image` takes priority there. In a features module, set `icon` on each feature.

| Subject | ID | Source |
| --- | --- | --- |
| Shuttle | `flight-shuttlecraft` | [Spaceflight](../assets/illustrations/flight/shuttlecraft.svg) |
| Branching silt delta | `earth-silt-delta` | [Landscapes](../assets/illustrations/earth/silt-delta.svg) |
| Switching yard | `transit-switchyard` | [Transport](../assets/illustrations/transit/switchyard.svg) |
| Owl | `fauna-owl` | [Wildlife](../assets/illustrations/fauna/owl.svg) |
| Dashboard | `interface-dashboard` | [Interface](../assets/illustrations/interface/dashboard.svg) |
| Headphones | `sound-phones` | [Music](../assets/illustrations/sound/phones.svg) |

For a template, use `orb_entry` to look up translated metadata and `orb_svg` to embed trusted artwork. In Markdown, use [inline icons](Components.md#insert-icons-in-text) or [artwork shortcodes](Components.md#include-artwork) with Shortcode Core.

~~~twig
{{ orb_svg('illustrations', 'flight-shuttlecraft')|raw }}
<a href="{{ orb_url('/')|e }}">
  {{ orb_svg('icons', 'home')|raw }}
  {{ 'ORB.HOME'|t }}
</a>
~~~

Icons inherit `currentColor` and are hidden from assistive technology. Give an icon-only button an accessible name in the page language. For standalone images, use a localised `alt` description for meaningful content and `alt=""` for decoration.

## Fit the surrounding surface

Inline drawings inherit the page palette. External SVG images use the colours stored in the file. The cutouts in an illustration use the page background. On a card, match those cutouts to the card’s surface.

~~~css
.art-on-card {
  --orb-background-primary: var(--color-background-secondary);
}
.art-on-card > svg {
  display: block;
  width: 100%;
  height: auto;
}
~~~

## Draw a matching illustration

1. Compare two neighbouring pieces in the same series at the size readers will see. Match their visual weight, rounded ends, spacing and amount of detail.
2. Sketch a recognisable silhouette on the local 100 × 100 grid. Use the primary violet for the main form, blue for a smaller detail and paper-coloured cuts to separate overlapping shapes.
3. Frame the subject on a transparent 320 × 200 canvas. Choose a nebula whose movement supports the silhouette. Leave space around the focal detail. The layers are `nebula`, `stars` and `subject`. Hide the first two to check the silhouette on its own.
4. Check light and dark surfaces, a card, a small preview and a print proof. Preserve explicit fill and stroke attributes for standalone use.

Edit the appropriate numbered series file under [dev/illustrations](../dev/illustrations/). Follow [01-flight.cjs](../dev/illustrations/01-flight.cjs) and the [drawing primitives](../dev/illustrations/primitives.cjs). Each entry supplies a slug, English and German titles, a nebula index from 0 to 19, geometry, and optional rotation and scale. The filename after the number determines the directory and ID prefix. Keep that prefix and all published IDs stable.

Use `center(x, y, scale, shape)` to place an asymmetric subject's visual centre at (50, 50). Use `soft(opacity, shape)` for translucent details. Check the gaps between branches in [the delta](../dev/illustrations/04-earth.cjs) and between rails in [the switching yard](../dev/illustrations/09-transit.cjs) at thumbnail size.

## Draw a matching icon

Use a 24 × 24 grid, a 1.8-unit stroke, rounded ends and consistent margins. Check recognition at small sizes. Add an entry to [icons.txt](../dev/icons/icons.txt) in the appropriate category. Separate ID, English title, German title and geometry with vertical bars. Separate individual shapes with semicolons. Use SVG paths beginning with `M` or these shortcuts.

| Syntax | Geometry |
| --- | --- |
| `@x y radius` | Circle |
| `!x y radius` | Solid dot |
| `#x y width height radius` | Rounded rectangle |
| `~x y rx ry` | Ellipse |

## Export and verify

Run the builder for the collection you changed in the Aurora directory. The first command in each pair writes the SVGs and catalogue. The second compares them without writing.

~~~sh
node dev/illustrations/build.cjs
node dev/illustrations/build.cjs --check
~~~

~~~sh
node dev/icons/build.cjs
node dev/icons/build.cjs --check
~~~

Run `node dev/system/artwork.cjs` to export the English and German text for Grav, then `npm run build` to refresh CSS. Review the generated files alongside the source. Clear the Grav cache after installation to refresh the editor choices.

[Panoramas](Hero.md) · [Empty states](States.md) · [Back to Aurora](../README.md)
