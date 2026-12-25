# Aurora bilingual demo

Try a journal, modular landing page, manual with two editions, API reference and short course in a disposable Grav site. The demo supplies content and settings only. It contains no Grav installation, theme, account or plugin.

1. Install Aurora in Grav 2.2.43 or later in the 2.x series.
2. Start with an empty `user/pages/` directory. Copy the contents of [pages](pages/) there.
3. Merge [the sample settings](config/system.yaml) into `user/config/system.yaml`. Keep your other settings. To test a child theme, set `pages.theme` to its slug.
4. Run `php bin/grav clearcache` from the Grav root and open the site in English at `/` and German at `/de`.

Compare `/docs/sketch` with `/docs/v1/sketch`, open `/docs/api` and follow the course from `/course`. The English and German versions share the same lesson routes and local progress. Reset progress on the course page after the test.

Open `/projects/fieldbook` for two related decisions. Check that the stable download on `/projects/fieldbook/releases` stays recommended when a newer preview exists. Try the migration steps at `/docs/migration`, the line comparison at `/docs/changes` and the term links at `/docs/glossary`.

The `/status` page starts without incident records or a health confirmation. It should report unavailable data until you enable the optional Flex Objects directory. No incident files are installed by the demo.

The journal requests the optional Pagination plugin. Preflight reports two missing integrations on a stock site without Pagination, one for each translation. The journal still lists its articles.

Keep the demo separate from live site content. Remove it by restoring the previous pages and settings together, then clear the Grav cache.
