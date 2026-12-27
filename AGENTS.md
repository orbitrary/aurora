# Working on Aurora

Aurora is a standalone Grav 2.x theme for publishing, technical documentation and full-page content. Start with the [site guide](docs/Setup.md). Work in this repository. Leave other themes, installed plugins, vendor code and site content alone.

## Find the right source

- `aurora.php` loads the theme and registers editor providers. `src/Aurora.php` connects Grav events and Twig helpers. `src/` handles presentation, branding, documentation versions and motion. Follow `templates/layouts/` and the relevant partial before changing markup. Preserve the shared head, deferred assets and optional footer. Static content belongs directly inside the body.
- Standard pages are the fallback. Keep documentation versions scoped to their section. Optional integrations must degrade gracefully when a plugin is missing. Test the integration without patching the plugin.
- Keep edition resolution in `DocEditions` shared by navigation, redirects and search. Check [version boundaries](docs/Versions.md) with two projects using the same version name. Keep HTMX optional and verify normal links, history, keyboard focus and the existing plugin assets.
- Use [inherited visibility and Twig blocks](docs/Extensions.md) for section and child customisation. Keep visibility separate from access permissions. Maintain the mobile page tree without JavaScript and test keyboard order after Alpine loads.
- Register public links through [onAuroraNavigation](docs/Navigation.md). Keep [course progress](docs/Courses.md) local to the reader. Test shortcode registration with and without Shortcode Core. Keep API pages usable without an importer.
- Edit theme defaults in `aurora.yaml`, shared form and picker translations in `languages/editor/{en,de}.yaml`, and frontend and shortcode translations in `languages/{en,de}.yaml`. Grav resolves these values directly. Keep theme defaults and their translated labels out of generators and tests. The build profile in `dev/aurora.json` lists the artwork collections and builders.
- Edit the field schemas in `dev/system/settings.cjs` and `dev/system/pages.cjs`. Run `npm run blueprints` for schema changes. Keep the dynamic `@data-options` providers and fixed choices intact. Use `--child` only for an explicitly requested child export. Keep English defaults, German translations and stable keys. Write guides in English for site owners, with relative links and working examples. The release includes the README but omits `docs/`. Link from the README to guides on GitHub.
- Keep package metadata and dependency versions in the hand-maintained `blueprints.yaml`. Its `extends@` loads `blueprints/settings.yaml`. The generator writes page forms to `blueprints/pages/` and module forms to `blueprints/pages/modular/`. Keep the generator independent of the manifest.
- Follow [Site artwork](docs/Artwork.md) for trusted files under `user/artwork/assets/`. PHP discovers them after `php bin/grav clearcache` from the Grav root. Keep uploads separate. Site additions need no Node.js build or changes to theme catalogues or blueprints.
- Keep Alpine CSP, WOFF2 fonts and other runtime assets local. Ship brand assets and panoramas in `images/`, inline illustrations and icons under `assets/`, and Editor Pro integrations in `js/`. Keep `admin-next/fields/orb-artwork.js` at the path used by the Admin API for field discovery. Keep alternate brand exports in `dev/brand/` and the deployable preflight command under `tools/`. Leave TTF files out of the repository and release packages. Edit `css/site.css` or its imports. Use `npm ci` and `npm run build` for a local Tailwind build, or `php bin/plugin tailwind4 compile aurora` in Grav. Include affected outputs. Keep [LICENSE](LICENSE) in sync with distributed dependencies.

## Draw for the collection

Read [Panoramas](docs/Hero.md), [Illustrations](docs/Illustrations.md) and [Motion](docs/Motion.md). Use violet and blue nebulae, simple silhouettes and a quiet left side. Build each scene around a specific relationship between subject, light and setting. Avoid repeated backdrops, brand mascots and bulk variations. Match the scale and visual weight of neighbouring illustrations.

Every panorama needs two lighting variants and a subtle seamless loop. Keep it legible at rest, in print and with reduced motion. Respect the global `svg_motion` switch. Only inline trusted artwork. Edit the source and export an existing pair with `node dev/hero/build.cjs --only veil-lagoon`, substituting the actual ID. Review desktop and mobile crops in both modes and check the loop boundary.

For the bundled collection, edit the drawings and bilingual text under `dev/`. Aurora owns shared state copy in `dev/states/content.json`. Run the affected builder, then `node dev/system/artwork.cjs` to refresh the Grav translations. Review the SVGs, source catalogues in `dev/catalog/` and generated `languages/artwork/{en,de}.yaml` together. Keep manual drawings at distinct paths.

Run `npm run build` after regenerating bundled artwork, even for label changes. Tailwind scans the shipped translations automatically. Ignore development sources and documentation when compiling CSS so the checkout and extracted theme produce the same output. Review `git diff -- build/css/site.css` before committing.

For inline SVGs, use scoped classes or data attributes for styling and CSS keyframes or independent offsets for timing. Avoid CSS ID selectors such as `#star` and SMIL timing references such as `begin="pulse.end+1s"`. The inline renderer prefixes IDs even on the first insertion. It updates local references such as `url(#gradient)` and `href="#shape"`, but leaves selectors and timing expressions unchanged. Check two copies of the drawing on the same page.

## Verify the change

Keep third-party analysis tools and their caches outside this checkout. Follow [Testing](docs/QA.md) for PSR-12, PHPStan and ESLint checks. Keep regression tests and build sources in the project.

- Check that `npm ci`, `npm run build` and `npm run watch` work in the extracted theme. Other npm scripts run from a source checkout with `dev/` present.
- From this root run `npm run check`, `php dev/tests/inline-svg.php` and `php dev/tests/motion.php` as relevant. Test regeneration with `node dev/tests/exports.cjs`. Lint changed PHP with `php -l`. Review generated diffs.
- On a clean test installation, run `php dev/tests/artwork.php /path/to/grav`, `php dev/tests/blueprints.php /path/to/grav`, `php dev/tests/presentation.php /path/to/grav` and `php dev/tests/discovery.php /path/to/grav`. Check saving and reopening a page in Admin separately.
- Test [preflight](docs/Preflight.md), layouts and optional sharing metadata with the commands in [Testing](docs/QA.md). Exercise the [demo](docs/examples/README.md) with Grav’s CSS and JavaScript pipelines both disabled and enabled.
- Follow the [preview guide](docs/Release.md) to build the archives outside the repository. Test the extracted package and preserve each build manifest. Use `--draft` only for local rehearsals.
- If `../testing-instance/` exists, check that `user/themes/aurora` there points to this checkout. From that Grav root run `php bin/grav clearcache`. Reuse a running local server or start `symfony serve` and use the printed URL. Leave existing pages and settings intact and stop only the server you started.
- Follow the [testing guide](docs/QA.md) for plugin and bilingual route checks. If no test site is available, run the file checks and identify what remains untested. Keep the installation and its data out of this repository.
