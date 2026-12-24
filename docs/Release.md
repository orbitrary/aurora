# Aurora developer preview

Use the preview on a disposable site first. Keep a working theme and a matching site backup available during a production trial. A preview may change page fields, settings and extension points between builds. Read [the support policy](../SECURITY.md) before deploying.

## Install or update

1. Check that the release manifest `aurora-build.json` has `draft: false`. Match its commit with the build you intend to use. Compare the SHA-256 digest of `aurora.zip` with the manifest, for example with `shasum -a 256 aurora.zip`.
2. Back up the current theme directories, pages, uploads, environment settings and plugin data. Record the active theme, Grav and PHP versions, enabled plugins, deployment paths and current search index. Keep this backup outside the document root.
3. Extract the archive in a clean staging directory. Install the entire `aurora/` directory under `user/themes/`. Replace the previous directory as a unit during a maintenance window. Merging files into an old tree can leave obsolete files behind. Keep site overrides in `user/config/themes/aurora.yaml`.
4. Before activation, run `php user/themes/aurora/tools/preflight.php .` from the Grav root. Review the report and compare important routes with the current site. For multisite, pass `--user=/path/to/user` for the intended content root. The command leaves the content untouched.
5. Set `pages.theme` to `aurora` in the relevant environment. Run `php bin/grav clearcache` and refresh any external page cache. Rebuild the YetiSearch Pro pages index under the active theme if using edition filters.
6. Verify the home page, a translated nested route, a missing route, representative content, search and login with the deployed asset and cache settings. Test signed-in and anonymous access separately. In Admin, save and reopen a disposable page. Confirm that existing site uploads and overrides still resolve.

Use the separate `aurora-demo.zip` only with an empty content directory. Follow the enclosed guide. The demo supplies bilingual pages and a configuration example, with no accounts or bundled plugins.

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
node tools/tests/exports.cjs
python3 tools/release.py ../packages
~~~

If a build changes tracked files, review and commit the intended outputs before packaging. The packager reads the committed files from a clean checkout, sorts entries, normalises timestamps and file modes, and checks every ZIP entry against the checkout. The theme includes compiled assets, local fonts, licences, source CSS for Tailwind4 and the preflight command. It excludes development tools, tests, demo content and site configuration.

For local rehearsals, `python3 tools/release.py --draft ../trial` also includes untracked files in the selected folders. Inspect these files before testing. The draft manifest records the base commit and the actual archive digests. A draft cannot identify an exact source revision. Use separate output directories for each candidate.

To check reproducibility with the same Python and zlib versions, run the packager again in a second output directory and compare the manifests. Install the ZIPs on a clean site and follow the source checkout's `docs/QA.md` before promoting a build. GitHub Actions produces test artifacts and does not publish releases.
