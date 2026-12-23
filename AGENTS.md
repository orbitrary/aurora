# Working on Aurora

Aurora is a standalone Grav 2.x theme for publishing, technical documentation and full-page content. Start with the [site guide](docs/Setup.md). Work in this repository. Leave other themes, installed plugins, vendor code and site content alone.

## Find the right source

- `aurora.php` registers the Twig helpers. `src/` handles presentation, branding, documentation versions and motion. Follow `templates/layouts/` and the relevant partial before changing markup. Preserve the shared head, deferred assets and optional footer. Static content belongs directly inside the body.
- Standard pages are the fallback. Keep documentation versions scoped to their section. Optional integrations must degrade gracefully when a plugin is missing. Test the integration without patching the plugin.
- Edit fields in `tools/system/blueprints.cjs` and labels in `tools/system/interface.yaml`. Run `npm run blueprints` for Aurora. Use `--child` only for an explicitly requested child export. Keep English defaults, German translations and stable keys. Write guides in English for site owners, with relative links and working examples.
- Keep Alpine CSP, fonts and other runtime assets local. Edit `css/site.css` or its imports. Use `npm ci` and `npm run build` for a local Tailwind build, or `php bin/plugin tailwind4 compile aurora` in Grav. Include affected outputs. Keep [LICENSE](LICENSE) in sync with distributed dependencies.

## Draw for the collection

Read [Panoramas](docs/Hero.md), [Illustrations](docs/Illustrations.md) and [Motion](docs/Motion.md). Use violet and blue nebulae, simple silhouettes and a quiet left side. Build each scene around a specific relationship between subject, light and setting. Avoid repeated backdrops, brand mascots and bulk variations. Match the scale and visual weight of neighbouring illustrations.

Every panorama needs two lighting variants and a subtle seamless loop. Keep it legible at rest, in print and with reduced motion. Respect the global `svg_motion` switch. Only inline trusted artwork. Edit the source and export an existing pair with `node tools/hero/build.cjs --only veil-lagoon`, substituting the actual ID. Review desktop and mobile crops in both modes and check the loop boundary.

## Verify the change

- From this root run `npm run check`, `node tools/system/blueprints.cjs --check` and `php tools/tests/motion.php` as relevant. Lint changed PHP with `php -l`. Review generated diffs.
- If `../testing-instance/` exists, check that `user/themes/aurora` there points to this checkout. From that Grav root run `php bin/grav clearcache` and `symfony serve`. Use the printed URL. Leave existing pages and settings intact and stop only the server you started.
- Follow the [testing guide](docs/QA.md) for plugin and bilingual route checks. If no test site is available, run the file checks and identify what remains untested. Keep the installation and its data out of this repository.
