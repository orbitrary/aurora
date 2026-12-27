# Test an Aurora site

**Testing an installed theme?** Start with the [compatibility report](Preflight.md), then [check the site in a browser](#review-the-change-in-a-browser). The [preview guide](Release.md) covers upgrades and rollback. You can complete these checks with the theme ZIP alone.

**Testing a code change?** Run the file checks below in a source checkout. Use a disposable Grav installation for the [integration tests](#run-the-grav-integration-tests) and [bilingual demo](#try-the-example-site). The theme ZIP omits the development scripts.

## Check the theme files

Run these commands in the directory containing `aurora.php`. Use a current Node.js installation with npm and a PHP CLI compatible with your Grav installation.

~~~sh
npm run check
node dev/tests/exports.cjs
php dev/tests/inline-svg.php
php dev/tests/motion.php
~~~

After `npm ci`, run `npm run check:css` to compare a temporary Tailwind build with the shipped stylesheet. For a sibling child checkout, run `npm run check:css -- --child` from Aurora. If the stylesheets differ, run `npm run build` or `npm run build:child` and review the diff before committing.

Tailwind discovers source files automatically. Keep development sources, documentation and repository instructions outside that scan so checkout builds and extracted ZIPs produce the same utilities.

The file checks cover identifiers, asset paths, SVG structure, local font references, translations, generated fields and motion rules. The inline SVG test checks repeated IDs, internal references, accessible labels and decorative artwork.

Use `npm run generate -- --check` to check only the generated files. The check fails on missing or stale outputs and leaves them untouched. The export test rebuilds in a temporary directory, verifies that manual drawings survive, checks for redundant writes and exercises a build without release metadata. With a sibling Comet checkout, run `node dev/system/generate.cjs --child --check` and `node dev/tests/exports.cjs --child` to check the child.

For a full export from the Aurora sources, run `npm run generate`. This updates palette sources, SVGs, JSON catalogues, artwork translations and editor fields. The [build profile](../dev/aurora.json) lists the collections and builders. Rebuild CSS after changes to palettes or bundled artwork, including its labels. Include `build/css/site.css` with the theme. A fresh Grav installation reads this file to discover the installed palettes. [Site artwork](Artwork.md) stays outside the export.

To reproduce the compiled CSS, run `npm ci` followed by `npm run build` from Aurora. Repeat those two commands inside the extracted Aurora archive. Check that `npm run watch` also starts there and rebuilds on a local CSS edit. Use the source checkout for the remaining scripts. With a sibling Comet checkout, run `npm run build:child` from the Aurora source checkout. This refreshes the child imports and compiles Comet using the parent's installed dependencies.

## Check source quality

Install PHP_CodeSniffer and PHPStan outside the checkout and put their executables on your PATH. From Aurora, replace the example path with the installed Grav root.

~~~sh
phpcs --standard=PSR12 --extensions=php aurora.php src tools/preflight.php tools/preflight dev/tests
phpstan analyse --level=8 --autoload-file=/path/to/grav/vendor/autoload.php aurora.php src tools/preflight.php tools/preflight
~~~

For a child integration test, include its entry point and source directory in the same PHPStan command so the analyser can resolve the parent class. Run PHP_CodeSniffer on the child separately.

Use ESLint’s recommended rules with Node.js globals for `dev/**/*.cjs` and browser globals for the scripts directly under `js/` and in `admin-next/fields/`. Exclude the bundled third-party scripts in `js/vendor/`. Keep the flat configuration, packages and caches in the external tooling directory. With that configuration in place, run the following command from Aurora.

~~~sh
eslint --config /path/to/tooling/eslint.config.mjs 'js/*.js' 'admin-next/**/*.js' 'dev/**/*.cjs'
~~~

## Verify local typography

The [text family catalogue](../assets/fonts/families.json) supplies the Admin choices, inline selectors, logo IDs and Editor Pro list. Keep the existing IDs stable. After a change, run `npm run vendor`, `npm run palette`, `npm run blueprints` and `npm run build`. Review the generated colour roles, font stylesheets and translation changes. Refresh child forms and CSS when publishing both themes.

When updating bundled dependencies, keep [package.json](../package.json) and [package-lock.json](../package-lock.json) together. Run `npm ci` and `npm run vendor` in the source checkout to refresh the local assets.

For `@tabler/icons-webfont`, the vendor script copies the official named classes, the WOFF2 subsets they reference and the licence together. Both the shortcode and the Editor Pro search use that stylesheet directly. Verify `[ti=home]`, `[orb-icon=home]` and an unknown name in a paragraph with page Twig disabled. Check the preview and an accessible label containing an ampersand.

Fontsource packages are pinned in the lockfile. Keep the two WOFF2 sources for Noto Color Emoji in one `@font-face` with their `tech()` hints and the shared emoji range. The [older SVG-only subsets](https://github.com/fontsource/fontsource/issues/588) can render blank in Chromium.

Check the network panel with the cache disabled and the Grav asset pipeline both on and off. Test plain Latin text, then add a rocket (U+1F680). On a fresh installation, check the request against `emoji_font` in [aurora.yaml](../aurora.yaml). With `emoji_font: color`, verify that the browser loads only the first supported Noto colour source and draws the glyph. A browser without either technology should use monochrome Noto Emoji.

For standalone WOFF2 releases, verify the upstream file and update its SHA-256 and supported colour formats in [the emoji catalogue](../dev/catalog/emoji.json). Keep the original font and licence together.

- [SavEmojis Color 1.3.4](https://github.com/Sav22999/savemojis-color/releases/tag/1.3.4) uses the [font licence](https://github.com/Sav22999/savemojis-color/blob/1.3.4/LICENSING.md). The separate drawings are outside the theme.
- [Mona12 Color Emoji 2026.10.09](https://github.com/MonadABXY/mona-font/tree/2026.10.09) ships as `web/Mona12ColorEmoji.woff2` with `OFL.txt`. Check the Mona and Noto notices against the [theme licence](../LICENSE) when updating the font.

In Admin, save a custom font, switch to a preset and reopen the form. Test a page with ordinary digits, a flag, a keycap and a joined emoji in each emoji face. Check that glyphs are visible even when all font requests report success. Verify inline roles with both brightness modes and ensure long keep-together groups fit a narrow column.

## Maintain the forms

- Set theme defaults in [aurora.yaml](../aurora.yaml). A child overrides individual settings in its own YAML. The generated selects, toggles and numeric fields use Grav’s `config-default@` with the named theme, including nested paths such as `themes.aurora.footer.enabled`. Changing a value requires no form export.
- Translate form labels, help and artwork controls in the [English](../languages/editor/en.yaml) and [German](../languages/editor/de.yaml) editor files. Edit [English](../languages/en.yaml) and [German](../languages/de.yaml) frontend text and shortcode dialogs separately. Keep keys stable when rewording a label. A site can override a single key under `user/languages/`. Clear the Grav cache after edits.
- For schema changes, edit [theme fields](../dev/system/settings.cjs) or [page and module fields](../dev/system/pages.cjs). Use language keys for labels. Defaults for new list rows and page headers belong to those fields.
- Run `npm run blueprints` for Aurora. When updating a sibling Comet checkout as well, run `npm run blueprints -- --child`. Inspect the generated [page forms](../blueprints/pages/) and [module forms](../blueprints/pages/modular/).
- Keep package details, versions and dependency constraints in [blueprints.yaml](../blueprints.yaml). Grav loads the generated [settings form](../blueprints/settings.yaml) through `extends@`. The explicit theme path works when the editor opens an inactive theme. Each checkout owns its manifest.

## Check plugin templates

To check the optional plugin templates with Grav’s Twig parser, run `php dev/tests/plugins.php . /path/to/grav`. Supply the Grav root containing `vendor/autoload.php`. This check uses simulated plugin responses. It does not submit forms or contact a service.

## Run the Grav integration tests

Start with a clean site with Aurora installed and no artwork or translation overrides. Enable English and German as in the [demo configuration](examples/config/system.yaml) before running the language switcher check. Grav sets up multilingual routing at startup. Run these commands from Aurora, replacing `/path/to/grav` with the Grav root.

~~~sh
php dev/tests/artwork.php /path/to/grav
php dev/tests/blueprints.php /path/to/grav
php dev/tests/presentation.php /path/to/grav
php dev/tests/discovery.php /path/to/grav
php dev/tests/versions.php /path/to/grav
php dev/tests/components.php /path/to/grav
php dev/tests/navigation.php /path/to/grav
php dev/tests/publishing.php /path/to/grav
php dev/tests/courses.php /path/to/grav
php dev/tests/layouts.php /path/to/grav
php dev/tests/metadata.php /path/to/grav
php dev/tests/preflight.php /path/to/grav
php dev/tests/reference.php /path/to/grav
php dev/tests/projects.php /path/to/grav
php dev/tests/status.php /path/to/grav
php dev/tests/artwork-picker.php /path/to/grav
php dev/tests/chapter-end.php /path/to/grav
php dev/tests/editor.php /path/to/grav
php dev/tests/typography.php /path/to/grav
~~~

- The artwork check compares discovered IDs, paths and English and German text with the source catalogues. It also checks missing records, language fallback and motion.
- The blueprint check compares the resolved defaults with Grav’s configuration and checks types, numeric limits, choices and translation keys. Run it on a clean installation to test the packaged defaults.
- The presentation check exercises the registered palette helper, invalid IDs, page pins, CSS limits, action links and SVG post previews.
- The discovery check uses temporary roots to test collisions, incomplete pairs, links, warm caches, site isolation and palettes split across compiled CSS blocks.
- The version check compares project boundaries, chapter links, search filters and redirects. The components check renders API pages and shortcodes with synthetic input.
- The navigation, publishing and course checks exercise menu events, scoped notices, language links, journal filters, gallery media, captions and invalid durations.
- The layout check covers inherited visibility and Twig overrides. The metadata check covers sharing defaults, escaping, JSON-LD and language URLs. The preflight check scans synthetic pages and configuration.
- The reference check covers heading targets and line comparisons. The project checks cover public child pages, release recommendations, downloads and decision relationships. The status check covers publication and the expiry of a manual check.
- The artwork picker check simulates an Admin 2 blueprint response. Verify search, preview, saving and reopening separately in Admin. The chapter-end test checks inherited decoration settings and standalone output.
- The optional typography check uses the installed Shortcode Core stack parser and exercises named and shorthand attributes, inline icons, accessible labels, nested roles, literal colours and disabled tags.
- The optional editor check calls the Editor Pro controller in both languages with an unsaved account. It skips when Editor Pro or the API plugin is missing.

Append `--child` to the artwork, blueprint, presentation, navigation, publishing, course, layout, project, chapter-end, artwork picker, typography and editor commands when testing a child installation. The child blueprint check also covers inactive Aurora settings.

Test selection and saving separately in Admin on a disposable site.

1. Follow [Site artwork](Artwork.md) to install a trusted pair and illustration with a new project ID. Leave the translations out for the first pass. Clear the Grav cache.
2. Verify that the ID appears once in **Panorama** and once in **Illustration** on a standard page. Select it in both fields, save the page and reopen it. Verify `hero.art` and `orb.art` in the page header and check both brightness modes on the site.
3. Switch the Admin language while keeping the page language fixed. Check English and German labels, a local translation override and the fallback for a missing translation. Reload to check the warm cache.
4. Remove the test files and overrides, run `php bin/grav clearcache` from the Grav root and reopen the editor. Confirm the ID has disappeared. Restore the original page and settings.

## Try the example site

Install the [bilingual demo](examples/README.md) from the checkout or `aurora-demo.zip` in an empty test site. Keep both languages and select the target theme in `pages.theme`. Without Pagination, preflight flags the two journal translations.

In the Grav root, run `php bin/grav clearcache`. Use your existing local server or run `symfony serve` there if the Symfony CLI is installed. If the Symfony CLI is unavailable, you can start Grav’s local PHP router with `php -S 127.0.0.1:8000 system/router.php` in the same directory.

In another terminal, switch to the Aurora directory. Replace the example address with the local URL printed by the server.

~~~sh
node dev/tests/smoke.cjs http://127.0.0.1:8000
~~~

The script checks 24 routes per language, including the home panorama, field guide palette, project releases, service status, API reference, course and static footer settings. It follows the asset URLs in the rendered pages to check the local stylesheet and deferred scripts.

Test first with separate files. Then enable Grav’s native pipelines in `user/config/system.yaml`, clear the cache and repeat the route and browser checks. Restore the original settings afterwards.

~~~yaml
assets:
  css_pipeline: true
  js_pipeline: true
~~~

## Record a performance baseline

On a disposable site, record the theme, Grav and PHP versions, enabled plugins, cache driver and pipeline settings. From the Grav root, use the local server address and run the following for each representative route.

~~~sh
php bin/grav clearcache
for request in 1 2 3 4 5 6 7 8; do
  curl -fsS -o /dev/null -w '%{http_code} %{time_total} %{size_download}\n' http://127.0.0.1:8000/
done
~~~

Compare the first request with the median of the seven warm requests. Record the status, elapsed seconds and HTML bytes separately from the browser's CSS, scripts, fonts and images. Count DOM elements with `document.querySelectorAll('*').length` in the browser console. Use server profiling on staging for peak PHP memory. Compare like-for-like runs before setting a performance budget.

## Review the change in a browser

| Area | Check |
| --- | --- |
| Navigation | Block JavaScript on a narrow screen and follow a link in the page tree. Enable scripts, open the menu with Enter, tab through the links and press Escape. Try touch and pointer controls. |
| Visibility | Hide the footer on a parent, show it on a child, then restore **Inherit**. Save and reopen each change. Check the [other switches](Extensions.md) on the relevant layouts. |
| Sharing | Enable [social previews](Setup.md#social-previews-and-structured-data) and inspect a post and a translated page. Check the canonical URL, language links, absolute image URL and JSON-LD. Watch for duplicate tags with plugins enabled. |
| Accessibility | Check landmarks, heading order, keyboard focus and contrast in both modes. Review automated accessibility findings alongside manual tests. |
| Identity | Upload a logo, change the text or font, save and reload. Check the fallback with one file and the switch with two files. Inspect the tab icon. |
| Colour | Switch between system, light and dark. Open a pinned page, a child and a page that returns to the site default. |
| Graphics | Read a two-line heading over each changed panorama. Check the full animation cycle, motion off, reduced motion and print. Try a missing page image. |
| Documentation | Open a matching chapter in both editions. Try one that is absent from the target edition. Check the sidebar, contents list and adjacent page links. |
| Reading | Test with HTMX off and on. Use Back, follow a link to a page with different assets and verify the title, focus and heading links. Check keyboard navigation in tabs. |
| Search | Try the same word in two editions and on a general page. Follow the [indexing instructions](Versions.md#search-one-edition) when using YetiSearch Pro. |
| Courses | Mark a lesson, reload, resume and reset progress. Test with storage blocked, progress disabled and a captioned video. |
| Static pages | Inspect the direct body content, styles, scripts and footer setting. Follow the manual redirect. Open print preview. |
| Plugins | Try the required feature with the plugin enabled and with it absent. Check signed-in and anonymous access where relevant. Use a test account and a safe destination for messages. |

Repeat the affected paths with the deployed URL prefix, cache and asset settings. On a restricted route, test access before login and after logout with a warm cache. When reporting an issue, describe the page, the action and what you observed. Use the [security policy](../SECURITY.md) for private reports.

## Open question for testing after the first stable release

Would optional `-light` and `-dark` pairs work for images selected from Grav page media? Aurora currently displays the selected file. A trial could look for a matching file on the same page, keep the selected image when its partner is missing and follow the reader’s brightness choice. Check downloads, image crops, gallery duplicates, lightbox targets and print before deciding whether to support this.

[Setup](Setup.md) · [Plugin integrations](PLUGINS.md) · [Back to Aurora](../README.md)
