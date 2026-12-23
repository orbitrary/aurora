# Test an Aurora site

Use an isolated Grav 2.x site for sample pages and configuration changes. You can run the catalogue checks from the Aurora directory without a running website.

## Check the theme files

Run these commands in the directory containing `aurora.php`. Use a current Node.js installation with npm and a PHP CLI compatible with your Grav installation.

~~~sh
npm run check
node tools/hero/build.cjs --check
node tools/illustrations/build.cjs --check
node tools/icons/build.cjs --check
node tools/system/blueprints.cjs --check
php tools/tests/motion.php
~~~

These checks read the catalogues and generated files. They cover identifiers, asset paths, SVG structure, local font references, editor lists and motion rules. A browser check is still needed for appearance, timing and interaction.

To check the optional plugin templates with Grav’s Twig parser, run `php tools/tests/plugins.php . /path/to/grav`. Supply the Grav root containing `vendor/autoload.php`. This check uses simulated plugin responses. It does not submit forms or contact a service.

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

The script requests 11 routes in each language. It expects the example page routes, the `sternatlas` palette pin on the field guide, a visible footer on the static page and a hidden footer on the print page. If a check fails, open the reported route and compare its content and settings with the corresponding example.

## Review the change in a browser

| Area | Check |
| --- | --- |
| Navigation | Use a mouse, keyboard and touch. Check the submenu arrow, Escape, focus and a narrow screen. |
| Identity | Upload a logo, change the text or font, save and reload. Check the fallback with one file and the switch with two files. Inspect the tab icon. |
| Colour | Switch between system, light and dark. Open a pinned page, a child and a page that returns to the site default. |
| Graphics | Read a two-line heading over each changed panorama. Check the full animation cycle, motion off, reduced motion and print. Try a missing page image. |
| Documentation | Open a matching chapter in both editions. Try one that is absent from the target edition. Check the sidebar, contents list and adjacent page links. |
| Static pages | Inspect the direct body content, styles, scripts and footer setting. Follow the manual redirect. Open print preview. |
| Plugins | Try the required feature with the plugin enabled and with it absent. Check signed-in and anonymous access where relevant. Use a test account and a safe destination for messages. |

Repeat the affected paths with the cache and asset settings you plan to deploy. When reporting an issue, describe the page, the action and what you observed. Use the [security policy](../SECURITY.md) for private reports.

[Setup](Setup.md) · [Plugin integrations](PLUGINS.md) · [Back to Aurora](../README.md)
