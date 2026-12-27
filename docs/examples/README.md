# Try Aurora in English and German

Explore a small observatory site. Start with a sketch, switch between editions of its field guide and download a sample observation. The demo includes pages and a configuration example. You supply Grav and the theme.

## Set up a disposable site

Use an empty test site. If it already contains pages you want to keep, save the pages and configuration outside the site before you start.

1. Install Aurora in Grav 2.2.43 or later in the 2.x series. To try a child theme, install it alongside Aurora.
2. Open the extracted `aurora-demo/` directory or `docs/examples/` in a source checkout. Copy the **contents** of [pages](pages/) into the empty `user/pages/` directory. The home page should be at `user/pages/01.home/default.en.md`.
3. Merge [the sample settings](config/system.yaml) into `user/config/system.yaml`. Keep your other settings. If you are testing a child theme, use its slug for `pages.theme`.
4. Run `php bin/grav clearcache` from the Grav root. Open `/` and look for **After dusk**. Visit `/de` for the German home page.

## Take a short tour

| Open | Try this |
| --- | --- |
| `/docs/sketch` | Switch to the first edition. At `/docs/v1/sketch`, the instructions change from comparing two observations to recording a single view. |
| `/docs/glossary` | Follow a term link, then open `/docs/changes` to see which lines changed between observations. |
| `/docs/api` | Open the sample response. You can read the request and response without running an API. |
| `/projects/fieldbook` | Follow the decision that replaced ADR-001. At `/projects/fieldbook/releases`, the recommended download is version 1.0.0 even though a newer preview exists. |
| `/course` | Mark a lesson complete, then visit `/de/course` in the same browser. Both translations share progress. Reset it on the course page when you finish. |

## If something looks different

- **The old home page still appears.** Check the location of `01.home`, the home alias and the active theme in the site configuration. Clear the Grav cache again.
- **Preflight reports missing Pagination twice.** The journal requests the optional plugin in both languages. It still lists articles without it.
- **The status page has no readings.** The demo lists services at `/status` without claiming they are healthy. It includes no incident records or live monitoring.

To remove the demo, restore your original pages and settings together and clear the Grav cache.
