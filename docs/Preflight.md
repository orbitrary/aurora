# Check an existing site before switching themes

Keep your current theme active. Once you have placed Aurora in `user/themes/aurora/`, run this command from the Grav root, the folder containing `bin/grav`.

~~~sh
php user/themes/aurora/tools/preflight.php .
~~~

To check a new build before replacing the installed theme, open a terminal in the unpacked `aurora/` folder and run `php tools/preflight.php /path/to/grav`. Replace `/path/to/grav` with the full path to your site.

Use PHP CLI with the site's usual PHP version and extensions. The command loads Grav's installed Composer autoloader for YAML parsing. It does not initialise the site, run plugins, render Twig, clear caches, contact remote services or change any files.

## Choose a target

The default compares `user/pages/` against the Aurora copy containing the command. Add `--theme=slug` to include a child theme's layouts. The checker looks for the child under the selected user directory's `themes/` first, then beside Aurora. The child's theme stream must include `user://themes/aurora`. Run these examples from the Grav root.

~~~sh
php user/themes/aurora/tools/preflight.php . --theme=comet
php user/themes/aurora/tools/preflight.php . --user=/path/to/site/user --json
~~~

For multisite installations, repeat the check for each physical user directory. Pass the directory containing `pages/`, `config/` and `plugins/`. Shared streams and environment-specific configuration can change the live result.

## Interpret the findings

A match means the theme supplies a layout with the expected name. A matching layout can still need changes to the page fields. For example, an existing gallery module can use the same template name while keeping the images under a different key.

~~~text
aurora: 2 of 3 Markdown files matched a layout. 2 findings.
pages/01.home/_photos/gallery.en.md [gallery-fields] Use a list under gallery. Move gallery.items up one level if present.
pages/02.news/post.en.md [unknown-template] No matching theme layout. Check for a plugin or site template.
~~~

In this example, Aurora recognises the gallery layout but expects a different list of images. Open the gallery page on staging and compare its header with the [module examples](examples/pages/04.modules/). For the post, first check whether a plugin supplies the layout. If it was specific to your old theme, try the [article layout](Publishing.md) on a copy. Run the check again after making changes.

| Finding | What to check |
| --- | --- |
| `unknown-template` | Check whether a plugin supplies the page type. Compare the page header with the [available layouts](../README.md#choose-a-layout) before changing any filenames. |
| `gallery-fields`, `feature-fields`, `hero-fields` | Review nested galleries, older feature labels and top-level hero image fields. Compare a copy of the page with the [module examples](examples/pages/04.modules/). |
| `missing-media`, `invalid-media` | Check local filenames for hero images, covers, text modules, gallery images and videos, lesson videos, captions and release downloads. Check case on the target filesystem. |
| `decision-reference` | Supply unique decision IDs among sibling pages of the same language. Check for missing targets, duplicate IDs and cycles in `decision.supersedes`. |
| `missing-artwork`, `missing-palette` | Check the field and saved ID against the [artwork directories](Artwork.md#how-discovery-works) and the target theme's compiled colours. |
| `incomplete-panorama` | Supply both light and dark drawings in the same directory. Check incomplete overrides even when the parent supplies a usable fallback. |
| `artwork-unchecked` | Verify dynamic selections, unrecognised collections and non-standard values on the live page. |
| `plugin-missing`, `plugin-disabled`, `plugin-unknown` | Review the requested integration. A missing optional plugin may change the result without stopping the site. For example, a blog can display all posts without Pagination. |
| `invalid-header`, `invalid-settings` | Check YAML syntax, closing delimiters and file readability. |
| `symlink`, `unreadable`, `no-pages` | Inspect omitted content separately or select a different user directory. |

The checker counts Markdown files, including translations and unpublished files. It recognises language suffixes such as `.en.md`, `.de-DE.md` and `.pt_BR.md`, numbered folders, underscore modules and explicit `template` headers. It skips hidden entries and reports symlinks inside the pages tree.

Artwork checks cover static choices in page headers, gallery and link lists, social icons and the selected theme's site settings. They inspect site, child and parent assets without booting Grav. The check recognises the generic `states` directory and the child convention `<theme>-states`. If a child declares other directories in PHP, check those separately. Inline Twig, shortcodes and artwork supplied at runtime are outside this scan.

Plugin checks cover explicitly selected search providers, account controls, comments, widgets, the guestbook, contact forms, blog pagination and gallery lightboxes. The checker reads the selected theme's site overrides, checks for the requested plugins' entry files and reads their YAML settings. Automatic choices and theme defaults alone do not trigger plugin findings. A reported missing plugin is a prompt to review the intended behaviour.

The check cannot evaluate dynamic templates, access rules, custom route logic, page bodies or media codecs. Review the report on a private system because relative filenames can identify unpublished pages. Follow the [testing guide](QA.md) on a staging site before switching.

## Automate the check

Use `--json` for one object with `theme`, `files`, `matched` and `findings`. Each finding includes a relative `path`, a stable `code` and an English `message`. The report includes missing static artwork and palette IDs. It omits page bodies and raw YAML. Invalid input writes an error to standard error.

| Exit status | Meaning |
| --- | --- |
| 0 | Scan complete with no findings |
| 1 | Review findings, including any skipped content |
| 2 | Check the arguments, installation paths or child theme |

From a source checkout, run `php dev/tests/preflight.php /path/to/grav` to test the command with temporary synthetic pages and configuration.
