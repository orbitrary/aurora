# SVG motion

SVG animations are enabled by default. To disable them, turn off **Identity → Enable SVG animations** in Aurora’s settings or set `svg_motion: false` in `user/config/themes/aurora.yaml`. This single setting applies to all layouts, including static pages. Reduced motion keeps the drawing still. The print layout hides the decorative panorama and retains the heading and text. Other supported inline drawings print at rest.

If an image still moves after you turn animations off, check how the page includes it. A file selected from page media loads in its own image element. Use a still file there or [pair it explicitly with an animated SVG](#pair-an-external-svg-with-a-still) in a template.

## What the setting controls

| Artwork | Enabled | Disabled |
| --- | --- | --- |
| Indexed panorama via `orb_svg` | The scene runs its own eased loop. | The renderer removes motion styles while retaining palette rules. |
| Inline SVG with CSS | Author-defined keyframes can run. | Theme CSS suppresses animations and transitions on the SVG and its descendants. |
| Inline SVG with SMIL | The author controls duration and repetition. | Local JavaScript pauses the outer SVG clock at the start, including for later insertions. |
| Paired image files | JavaScript selects the animated file. | The ordinary `src` stays visible. |

A plain image, background image, embedded document or independent JavaScript player has its own animation behaviour. Provide a still alternative or integrate the setting into the player. A script that forces presentation styles can override normal CSS handling.

For catalogue SVGs, keep CSS keyframes and animation declarations in ordinary `<style>` blocks. Static paint rules can share a block with the animation. Use scoped classes for selectors and independent timing offsets. The inline renderer prefixes IDs and rewrites local paint and link references. CSS ID selectors and SMIL timing references to other elements keep their original names.

## Pair an external SVG with a still

~~~html
<img src="/images/sky-still.svg" data-svg-motion-src="/images/sky-loop.svg"
     width="1200" height="440" alt="">
~~~

Use a same-origin animated SVG with a simple `img`. The switch leaves `srcset` and `picture` sources alone. Keep the still file in `src` for visitors without JavaScript. Never inject an uploaded file as trusted inline markup.

## Connect a custom component

In Twig, `config.theme.svg_motion` supplies the site choice. In the browser, check `html[data-svg-motion="on"]`. A custom player should also respect print and changes to `prefers-reduced-motion`. Provide a complete first frame and leave a deliberately paused player paused when the setting changes.

- [Motion.php](../src/Motion.php) prepares trusted catalogue files.
- [integrations.css](../css/parts/integrations.css) covers inline CSS animations and transitions.
- [svg-motion.js](../js/svg-motion.js) manages SMIL clocks and paired images.

## Check a loop

1. View the still in light and dark modes. The scene should be legible before the animation starts.
2. Isolate the moving layer from any fixed transform. Check the pivot and edges at maximum displacement. Extend shapes beyond the frame where movement could reveal a gap.
3. Watch a full cycle and the next start. Match the first and last position, scale and opacity. Ease into direction changes. The panorama builder uses a midpoint keyframe at 50% and returns to the drawing’s original values.
4. Run `php dev/tests/motion.php` from an Aurora source checkout. Inspect the result in a browser with motion enabled, then disabled after reloading. Check reduced motion and print preview separately.

[Panorama design](Hero.md) · [Testing](QA.md) · [Back to Aurora](../README.md)
