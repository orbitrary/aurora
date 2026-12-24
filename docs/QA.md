# Test an Aurora site

Use an isolated Grav 2.x site for sample pages and configuration changes. You can run the catalogue checks from the Aurora directory without a running website.

## Check the theme files

Run these commands in the directory containing `aurora.php`. Use a current Node.js installation with npm and a PHP CLI compatible with your Grav installation.

~~~sh
npm run check
node tools/tests/exports.cjs
php tools/tests/inline-svg.php
php tools/tests/motion.php
~~~

The file checks cover identifiers, asset paths, SVG structure, local font references, translations, generated fields and motion rules. The inline SVG test checks repeated IDs, internal references, accessible labels and decorative artwork.

Use `npm run generate -- --check` to check only the generated files. The check fails on missing or stale outputs and leaves them untouched. The export test rebuilds in a temporary directory, verifies that manual drawings survive, checks for redundant writes and exercises a build without release metadata. With a sibling Comet checkout, run `node tools/system/generate.cjs --child --check` and `node tools/tests/exports.cjs --child` to check the child.

For a full export from the Aurora sources, run `npm run generate`. This updates palette sources, SVGs, JSON catalogues, artwork translations, editor fields and editor labels. Compile CSS separately if the palette sources changed. Include `build/css/site.css` with the theme. A fresh Grav installation reads this file to discover the installed palettes. [Site artwork](Artwork.md) stays outside the export.

To reproduce the compiled CSS, run `npm ci` followed by `npm run build` from Aurora. With a sibling Comet checkout, run `npm run build:child` from the same directory. This refreshes the child imports and compiles Comet using the parent's installed dependencies.

## Check source quality

Install PHP_CodeSniffer and PHPStan outside the checkout and put their executables on your PATH. From Aurora, replace the example path with the installed Grav root.

~~~sh
phpcs --standard=PSR12 aurora.php src tools/tests
phpstan analyse --level=8 --autoload-file=/path/to/grav/vendor/autoload.php aurora.php src
~~~

For a child integration test, include its entry point and source directory in the same PHPStan command so the analyser can resolve the parent class. Run PHP_CodeSniffer on the child separately.

Use ESLint’s recommended rules with Node.js globals for `tools/**/*.cjs` and browser globals for the scripts directly under `js/`. Exclude the bundled third-party scripts in `js/vendor/`. Keep the flat configuration, packages and caches in the external tooling directory. With that configuration in place, run the following command from Aurora.

~~~sh
eslint --config /path/to/tooling/eslint.config.mjs 'js/*.js' 'tools/**/*.cjs'
~~~

## Maintain the forms

- Edit [theme settings](../tools/system/settings.cjs) or [page and module fields](../tools/system/pages.cjs). The [blueprint generator](../tools/system/blueprints.cjs) owns the shared field types, translation keys and YAML layout.
- Run `npm run blueprints` for Aurora. When updating a sibling Comet checkout as well, run `npm run blueprints -- --child`. Inspect the generated form, page blueprints and shared editor labels.
- Keep package details, versions and dependency constraints in [blueprints.yaml](../blueprints.yaml). Grav loads [forms/settings.yaml](../forms/settings.yaml) through `extends@`. The explicit theme path works when the editor opens an inactive theme. Each checkout owns its manifest.
- Edit [frontend translations](../languages.yaml) directly. Only editor labels are generated from the field definitions.

## Check plugin templates

To check the optional plugin templates with Grav’s Twig parser, run `php tools/tests/plugins.php . /path/to/grav`. Supply the Grav root containing `vendor/autoload.php`. This check uses simulated plugin responses. It does not submit forms or contact a service.

## Check artwork and editor fields in Grav

Start with a clean site with Aurora installed and no artwork or translation overrides. Run these commands from Aurora, replacing `/path/to/grav` with the Grav root.

~~~sh
php tools/tests/artwork.php /path/to/grav
php tools/tests/blueprints.php /path/to/grav
php tools/tests/presentation.php /path/to/grav
php tools/tests/discovery.php /path/to/grav
php tools/tests/versions.php /path/to/grav
php tools/tests/components.php /path/to/grav
php tools/tests/navigation.php /path/to/grav
php tools/tests/publishing.php /path/to/grav
php tools/tests/courses.php /path/to/grav
php tools/tests/editor.php /path/to/grav
~~~

- The artwork check compares discovered IDs, paths and English and German text with the public exports. It also checks missing records, language fallback and motion.
- The blueprint check resolves theme, page and module fields, including fixed choices, defaults and translated labels.
- The presentation check exercises the registered palette helper, invalid IDs, page pins, CSS limits, action links and SVG post previews.
- The discovery check uses temporary roots to test collisions, incomplete pairs, links, warm caches, site isolation and palettes split across compiled CSS blocks.
- The version check compares project boundaries, chapter links, search filters and redirects. The components check renders API pages and shortcodes with synthetic input.
- The navigation, publishing and course checks exercise menu events, scoped notices, language links, journal filters, gallery media, captions and invalid durations.
- The optional editor check calls the Editor Pro controller in both languages with an unsaved account. It skips when Editor Pro or the API plugin is missing.

Append `--child` to the artwork, blueprint, presentation, navigation, publishing, course and editor commands when testing a child installation. The child blueprint check also covers inactive Aurora settings.

Test selection and saving separately in Admin on a disposable site.

1. Follow [Site artwork](Artwork.md) to install a trusted pair and illustration with a new project ID. Leave the translations out for the first pass. Clear the Grav cache.
2. Verify that the ID appears once in **Panorama** and once in **Illustration** on a standard page. Select it in both fields, save the page and reopen it. Verify `hero.art` and `orb.art` in the page header and check both brightness modes on the site.
3. Switch the Admin language while keeping the page language fixed. Check English and German labels, a local translation override and the fallback for a missing translation. Reload to check the warm cache.
4. Remove the test files and overrides, run `php bin/grav clearcache` from the Grav root and reopen the editor. Confirm the ID has disappeared. Restore the original page and settings.

## Try the example site

1. Install Aurora in a disposable Grav site. You can use a separate `testing-instance` if it is available and its content can be changed. Keep existing pages, configuration and credentials outside the theme repository.
2. Copy the contents of [examples/pages](../examples/pages/) into an empty `user/pages/` in that site. The examples include English and German files. For a single-language trial, copy one language and remove its language suffix. The automated route test requires both languages.
3. Merge these keys into the test site’s `user/config/system.yaml`. Keep other settings intact.

~~~yaml
home:
  alias: /home
pages:
  theme: aurora
languages:
  supported: [en, de]
  default_lang: en
  include_default_lang: false
~~~

In the Grav root, run `php bin/grav clearcache`. Use your existing local server or run `symfony serve` there if the Symfony CLI is installed. If the Symfony CLI is unavailable, you can start Grav’s local PHP router with `php -S 127.0.0.1:8000 system/router.php` in the same directory.

In another terminal, switch to the Aurora directory. Replace the example address with the local URL printed by the server.

~~~sh
node tools/tests/smoke.cjs http://127.0.0.1:8000
~~~

The script requests 15 routes in each language, including a mixed API collection and a course with two lessons. It expects the example page routes, the `sternatlas` palette pin on the field guide, a visible footer on the static page and a hidden footer on the print page. If a check fails, open the reported route and compare its content and settings with the corresponding example.

## Review the change in a browser

| Area | Check |
| --- | --- |
| Navigation | Use a mouse, keyboard and touch. Check the submenu arrow, Escape, focus and a narrow screen. |
| Identity | Upload a logo, change the text or font, save and reload. Check the fallback with one file and the switch with two files. Inspect the tab icon. |
| Colour | Switch between system, light and dark. Open a pinned page, a child and a page that returns to the site default. |
| Graphics | Read a two-line heading over each changed panorama. Check the full animation cycle, motion off, reduced motion and print. Try a missing page image. |
| Documentation | Open a matching chapter in both editions. Try one that is absent from the target edition. Check the sidebar, contents list and adjacent page links. |
| Reading | Test with HTMX off and on. Use Back, follow a link to a page with different assets and verify the title, focus and heading links. Check keyboard navigation in tabs. |
| Search | Try the same word in two editions and on a general page. Follow the [indexing instructions](Versions.md#search-one-edition) when using YetiSearch Pro. |
| Courses | Mark a lesson, reload, resume and reset progress. Test with storage blocked, progress disabled and a captioned video. |
| Static pages | Inspect the direct body content, styles, scripts and footer setting. Follow the manual redirect. Open print preview. |
| Plugins | Try the required feature with the plugin enabled and with it absent. Check signed-in and anonymous access where relevant. Use a test account and a safe destination for messages. |

Repeat the affected paths with the cache and asset settings you plan to deploy. When reporting an issue, describe the page, the action and what you observed. Use the [security policy](../SECURITY.md) for private reports.

[Setup](Setup.md) · [Plugin integrations](PLUGINS.md) · [Back to Aurora](../README.md)
