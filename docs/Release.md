# Aurora developer preview

Test the preview on a disposable site or a staging copy. Keep a working theme and a matching site backup. Page fields, settings and extension points may change between builds. Read the [support policy](../SECURITY.md) before you choose a build.

## Install or update

From the repository’s [Preview checks](https://github.com/orbitrary/aurora/actions/workflows/preview.yml), select a successful run for the commit you want to test. Download a `verified-grav-*` artifact and unpack it outside the web root. If no artifact is available, [build the packages from source](#build-and-verify-from-source).

| File | What to do with it |
| --- | --- |
| `aurora.zip` | Install this theme archive in Grav. |
| `aurora-demo.zip` | Optional [bilingual sample pages and settings](examples/README.md) for a site with an empty pages directory. Keep them separate from existing content. |
| `aurora-build.json` | Keep this manifest with the archives to identify the build and verify the downloads. |

1. Check that the manifest says `"draft": false` and that `commits.aurora` matches the selected revision. Run `shasum -a 256 aurora.zip` and compare the result with the entry for `aurora.zip` under `sha256`. Stop if they differ.
2. On an existing site, back up theme directories, pages, uploads, environment settings and plugin data outside the web root. Record the active theme, Grav and PHP versions, enabled plugins, deployment paths and current search index. Review the [changes since 0.1.x](#upgrade-from-01x).
3. Extract `aurora.zip` into an empty directory. Move the entire `aurora/` folder to `user/themes/`, replacing the previous folder as a unit. Merging files can leave obsolete blueprints behind. Keep site overrides in `user/config/themes/aurora.yaml`.
4. Run `php user/themes/aurora/tools/preflight.php .` from the Grav root and [review any findings](Preflight.md#interpret-the-findings). On multisite, pass `--user=/path/to/user` for the intended content root.
5. Set `pages.theme` to `aurora` in the relevant environment. Run `php bin/grav clearcache` and clear any external page cache. If you use edition filters, rebuild the YetiSearch Pro pages index under the active theme.
6. Visit the home page, a translated nested route and a missing route. Check search, login and restricted pages as both a guest and a signed-in user. Save and reopen a test page in Admin. Check that uploads and overrides still work. See the [browser checklist](QA.md#review-the-change-in-a-browser) for more cases.

## Upgrade from 0.1.x

Existing Markdown filenames, artwork IDs and site drawings under `user/artwork/assets/` can stay in place. If you maintain a child theme, custom CSS, templates or scripts, check for direct references to moved files.

| Previous location in Aurora | Location in 0.2.0 |
| --- | --- |
| `assets/hero/` | `images/hero/` |
| `assets/brand/` | `images/` for bundled brand files. Copy any extra exports you use into your own site assets. |
| `forms/settings.yaml` | `blueprints/settings.yaml` |
| `blueprints/<type>.yaml` | `blueprints/pages/<type>.yaml` |
| `blueprints/modular/<type>.yaml` | `blueprints/pages/modular/<type>.yaml` |

The theme manifest stays at `blueprints.yaml`. For child themes with animated poses or state mascots, check that each drawing works with motion disabled. Use the `static` option in `orb_svg` for a still frame.

## Rebuild CSS in an extracted theme

The compiled stylesheet is ready to use. For local CSS changes, run `npm ci` in the extracted Aurora directory, then `npm run build` for a single build or `npm run watch` while editing. The archive includes the same `package.json` and `package-lock.json` as the source checkout. Other npm scripts need the development files in the checkout.

## Roll back

Restore the previous theme directories and environment settings together. Restore any content edited in an incompatible format during the trial. Clear Grav and external page caches. Restore or rebuild the previous search index if it changed. Repeat the checks above. Keep the failed build manifest and report the exact route, language, plugin versions and cache settings with sensitive data removed.

## Preview test coverage

The initial rehearsal used fresh copies of the official Grav core packages and PHP 8.5.13 CLI. The automated jobs also target PHP 8.3 on Grav 2.2.43. Record the results for each candidate alongside its build manifest.

| Environment | Checks performed |
| --- | --- |
| Grav 2.2.43 and 2.2.48 | Extracted theme ZIPs, checked the stock pages with the packaged preflight tool and ran PHP integration checks against the installed themes. |
| Grav 2.2.48 with SimpleSearch 2.3.5 | Compared site-wide and edition-specific results and changed language on a results page. |
| YetiSearch Pro 2.3.4 | Checked both modal filters against synthetic documents in an isolated SQLite index. Rebuild and verify each site's own index separately. |
| Shortcode Core 6.2.12 and Editor Pro 2.0.29 with API 1.1.43 | Tested shortcode registration through the controller in both languages and with Shortcode Core disabled. |
| CodeSh 3.0.9 | Compared highlighted API examples with the plain code fallback when disabled. |

These are targeted checks. Rehearse site-specific permissions, plugin workflows, the active cache and the rollback on staging.

## Build and verify from source

Use a clean checkout, Git, Python 3.9 or later with zlib, Node.js 20.19 or later, npm and the PHP CLI. No build tools are needed on the deployed site. The preview targets Grav 2.2.43 through the remainder of the 2.x series. The CI checks cover specific releases and the bundled services they provide. Test other combinations and optional plugins separately.

~~~sh
npm ci
npm run build
npm run check
node dev/tests/exports.cjs
python3 dev/release.py ../packages
~~~

If a build changes tracked files, review and commit the intended outputs before packaging. The packager reads the committed files from a clean checkout, sorts entries, normalises timestamps and file modes, and checks every ZIP entry against the checkout.

Each theme defines its own exclusions with `export-ignore` in the root [`.gitattributes`](../.gitattributes). The packager checks top-level entries, so a rule for a directory applies to every file inside it. Review newly tracked files before packaging. The [preflight command](Preflight.md) stays in `tools/`. Aurora packages `docs/examples/` separately as `aurora-demo.zip`.

For local rehearsals, `python3 dev/release.py --draft ../trial` also includes untracked files that pass the Git ignore rules and the package exclusions. Inspect these files before testing. The draft manifest records the base commit and the actual archive digests. A draft cannot identify an exact source revision. Use separate output directories for each candidate.

To check reproducibility with the same Python and zlib versions, run the packager again in a second output directory and compare the manifests. Install the ZIPs on a clean site and follow the [source checkout’s testing guide](QA.md) before promoting a build. GitHub Actions produces test artifacts and does not publish releases.
