# Plugin integrations

You can publish pages, run a journal and maintain versioned manuals with Aurora alone. Add plugins for the features you need. Install each plugin and its dependencies separately.

| What do you want to do? | Where to start |
| --- | --- |
| Find a menu entry or search page content | [Choose a search provider](#choose-a-search-provider) |
| Add comments, breadcrumbs, pagination or a lightbox | [Common page features](#common-page-features) |
| Insert tabs, icons or inline text styles in Markdown | [Shortcode Core](#shortcode-core) |
| Embed a support form or download list | [Optional Pro plugins](#optional-pro-plugins) |
| Check a particular plugin before enabling it | [Plugin directory](#plugin-directory) |

## Choose a search provider

Set `search` in `user/config/themes/aurora.yaml` or choose **Navigation → Search** in the theme settings.

| Setting | Behaviour |
| --- | --- |
| `auto` | Tries YetiSearch Pro, SimpleSearch and TNTSearch in that order. Uses the first enabled provider with its template available. |
| `yeti` | Opens the YetiSearch Pro modal from the header. |
| `simplesearch` | Submits a GET form to the SimpleSearch results route. |
| `tntsearch` | Displays the TNTSearch field. Build the index in the plugin. |
| `local` | Filters the labels of links in the navigation. Page bodies are outside this search. |
| `'off'` | Hides the search control. |

**Search only finds menu links?** Aurora falls back to navigation search when the requested provider or its template is unavailable. This fallback requires the main menu. Check the [page visibility settings](Extensions.md#set-visibility-for-a-section) if the search control is missing. To search page content, enable a provider and check its index and results route. Choose distinct routes if you enable multiple search plugins.

For [edition-specific searches](Versions.md#search-one-edition), keep `docs_scoped_search` enabled. Rebuild the YetiSearch Pro pages index with the theme active after changing edition routes or membership. SimpleSearch filters its collection during the request.

## Common page features

- **Breadcrumbs.** Enable the plugin and set `breadcrumbs: true` in the theme. Check a page below the home page.
- **Pagination.** Enable the plugin and set `content.pagination: true` with a collection limit on the blog. See the [journal](examples/pages/03.blog/blog.en.md).
- **Language menu.** Enable `show_languages` and supply translated pages. LangSwitcher supplies the menu when available. Aurora builds alternate links from published Grav translations, including sites using absolute URLs or a subdirectory. This avoids [duplicated origins in the plugin partial](https://github.com/getgrav/grav-plugin-langswitcher/issues/77).
- **Comments.** Choose `comments: free` for the Comments plugin and enable the desired routes in that plugin. Set `comments: false` in page front matter to suppress Aurora’s comments section for the page.
- **Contents lists.** Set `docs_toc: false` when a plugin already supplies the full navigation for headings.
- **Login.** Enable `account_menu` for the [account control](Navigation.md). Check the guest link and the signed-in menu separately.
- **Lightbox Gallery.** Enable its default selector and assets to group [gallery photos and videos](Publishing.md#gallery). Ordinary media links remain available without the plugin.

## Shortcode Core

Enable **Shortcode Core 6** to insert [documentation components and artwork](Components.md) in Markdown. Aurora supplies tags for tabs, steps, accordion panels, file trees, [inline icons](Components.md#insert-icons-in-text), artwork and [inline typography](Components.md#format-part-of-a-paragraph). It extends the existing Core colour tag with theme roles. Site definitions with matching names take precedence. Keep Twig processing off in page content.

To test your setup, put `[ti=home]` in a paragraph and open the page. If you see the literal brackets, check that Shortcode Core is enabled for the page and uses its stack parser.

**Editor Pro** adds these entries to its shortcode picker when Shortcode Core is active. The four artwork fields use the same translated choices as the page editor. **CodeSh** optionally highlights the JSON and HTTP examples on API pages. The API templates also work without any of these plugins.

## Optional Pro plugins

The following settings require the corresponding plugin. Check the relevant account permissions in a test site.

**Comments Pro** can place comments automatically. For a chosen placement, set `comments: manual` in the theme and turn off duplicate automatic output in the plugin. On documentation pages, set `comments: true` in page front matter for manual placement. The [comments partial](../templates/partials/integrations/comments.html.twig) reads options such as `orb.comments.view_mode` and `orb.comments.form_position`.

**Helpdesk Pro** can embed a panel on a default page. Start with this front matter.

~~~yaml
---
title: Support
orb:
  widget: helpdesk
  helpdesk:
    view: form
    compact: true
---
~~~

The [helpdesk partial](../templates/partials/integrations/helpdesk.html.twig) accepts `form`, `requests`, `nav`, `search`, `feedback` and `contact`. Check which helpers your installation enables.

**Downloads Pro** can display [a list or grid](../templates/partials/integrations/downloads.html.twig) on an enabled downloads page. Choose `list`, `grid`, `list-files`, `grid-files` or `list-folders`. Aurora skips the panel when the plugin denies access or has already rendered the files in the content.

~~~yaml
---
title: Files
orb:
  widget: downloads
  downloads:
    layout: list
---
~~~

## Plugin directory

Start with the [features Aurora handles directly](#explicit-aurora-integration). The remaining tables describe checks for plugins that provide their own views, assets or services. A listing here does not guarantee compatibility with a particular release. Check the plugin’s requirements and [test the features you enable](QA.md#review-the-change-in-a-browser).

| Area | See |
| --- | --- |
| Forms, account screens or plugin pages | [Plugin views and fields](#plugin-views-and-fields) |
| Dependencies or conflicts with another theme or framework | [Special requirements](#special-requirements) |
| Image handling, embeds, headings or code highlighting | [Content, media and asset hooks](#content-media-and-asset-hooks) |
| Template filters, ratings or page views | [Optional Twig helpers and counters](#optional-twig-helpers-and-counters) |
| Caching, authentication or response headers | [Services, responses and processing](#services-responses-and-processing) |
| Outgoing mail | [Email transports](#email-transports) |
| Editing and debugging | [Administration and development](#administration-and-development) |

## Explicit Aurora integration

These packages have a named template, filter, component or configuration entry in the theme. Enable and configure each corresponding plugin separately.

| Plugin | Aurora entry point | Setup and verification |
|---|---|---|
| [`archives`](https://github.com/getgrav/grav-plugin-archives) | [`partials/integrations/widgets`](../templates/partials/integrations/widgets.html.twig) | Enable `widgets.archives` on a blog with archive data. Check year and month links. |
| [`breadcrumbs`](https://github.com/getgrav/grav-plugin-breadcrumbs) | [`layouts/standard`](../templates/layouts/standard.html.twig) | Set `breadcrumbs: true`. A trail appears below the header on non-home pages with breadcrumb data. |
| [`codesh`](https://github.com/trilbymedia/grav-plugin-codesh) | [`partials/api/details`](../templates/partials/api/details.html.twig) | Highlight JSON and HTTP examples in API references. Keep plain code blocks when the filter is unavailable. |
| [`comments`](https://github.com/getgrav/grav-plugin-comments) | [`partials/integrations/widgets`](../templates/partials/integrations/widgets.html.twig) | Set `comments: free` and enable the target routes in Comments. A page may opt out with `comments: false`. Verify submission and moderation. |
| [`error`](https://github.com/getgrav/grav-plugin-error) | [`error`](../templates/error.html.twig) | The theme renders the HTML error status and illustration. Verify the response status and non-HTML requests separately. |
| [`feed`](https://github.com/getgrav/grav-plugin-feed) | [`layouts/document`](../templates/layouts/document.html.twig) | Enable `widgets.feeds` for RSS and Atom links on blog pages. Check both feed routes and the collection. |
| [`form`](https://github.com/getgrav/grav-plugin-form) | [`modular/contact`](../templates/modular/contact.html.twig) | The contact module includes the configured form. The plugin also supplies its own form page. Check validation, process actions and redirects. |
| [`langswitcher`](https://github.com/getgrav/grav-plugin-langswitcher) | [`partials/languages`](../templates/partials/languages.html.twig) | Enable `show_languages` and configure multiple languages. Verify translated routes and the hreflang links in the document head. |
| [`login`](https://github.com/getgrav/grav-plugin-login) | [`partials/account`](../templates/partials/account.html.twig) | Enable `account_menu` for the sign-in link and login status. Login supplies account views and actions. |
| [`pagination`](https://github.com/getgrav/grav-plugin-pagination) | [`blog`](../templates/blog.html.twig) | Enable pagination in the blog collection. Test the first, intermediate and last pages as well as an empty collection. |
| [`readingtime`](https://github.com/getgrav/grav-plugin-readingtime) | [`item`](../templates/item.html.twig) | Enable `widgets.readingtime` for the guarded readingtime filter on articles. Confirm translated units. |
| [`relatedpages`](https://github.com/getgrav/grav-plugin-relatedpages) | [`partials/integrations/widgets`](../templates/partials/integrations/widgets.html.twig) | Enable `widgets.related`. Configure the plugin to supply `related_pages` on the intended page types. |
| [`shortcode-core`](https://github.com/getgrav/grav-plugin-shortcode-core) | [`src/Editor.php`](../src/Editor.php) | Enable Shortcode Core 6 with its stack parser. Aurora registers its templates and preserves site definitions. |
| [`simplesearch`](https://github.com/getgrav/grav-plugin-simplesearch) | [`partials/search/simple`](../templates/partials/search/simple.html.twig) | Set `search: simplesearch`. Test scoped and site-wide queries, language changes and the results page. Choose a separate route from TNTSearch. |
| [`tailwind4`](https://github.com/trilbymedia/grav-plugin-tailwind4) | [`aurora.yaml`](../aurora.yaml) | Review `input`, `output`, `sources` and `safelist_files` under `tailwind4`. Rebuild and verify dynamic classes, including plugin templates. |
| [`taxonomylist`](https://github.com/getgrav/grav-plugin-taxonomylist) | [`partials/integrations/widgets`](../templates/partials/integrations/widgets.html.twig) | Enable `widgets.taxonomy` on blog pages. Add tag values and verify filtered links. |
| [`tntsearch`](https://github.com/trilbymedia/grav-plugin-tntsearch) | [`partials/header`](../templates/partials/header.html.twig) | Set `search: tntsearch`. Build the plugin index and test dropdown, result page and empty queries. Check result route ownership. |

## Plugin views and fields

The plugin supplies the markup. Aurora provides a layout, a form field slot or a modular page. Review the plugin’s markup in your actual site layout.

| Plugin | Plugin template | Setup and verification |
|---|---|---|
| [`flex-objects`](https://github.com/trilbymedia/grav-plugin-flex-objects) | `templates/flex-objects.html.twig` | Plugin pages extend the base layout. Verify the selected directory, front-end views and edit permissions separately. |
| [`form-captcha-hcaptcha`](https://github.com/trilbymedia/grav-plugin-form-captcha-hcaptcha) | `templates/forms/fields/hcaptcha/hcaptcha.html.twig` | Add the plugin field to a Grav form. Check site keys and challenge behaviour with consent settings. |
| [`lightslider`](https://github.com/getgrav/grav-plugin-lightslider) | `templates/modular/lightslider.html.twig` | Use its own modular type. Check assets, navigation and focus in the modular page. |
| [`login-oauth`](https://github.com/getgrav/grav-plugin-login-oauth) | `login/templates/partials/login-oauth.html.twig` | Enable providers in the plugin. Review login form placement, provider redirects and account matching on staging. |
| [`login-oauth2`](https://github.com/trilbymedia/grav-plugin-login-oauth2) | `templates/login-oauth2/login-oauth2.html.twig` | Login providers supply their own markup. Verify enabled buttons and callbacks individually. |
| [`login-oauth2-apple`](https://github.com/trilbymedia/grav-plugin-login-oauth2-apple) | `templates/login-oauth2/providers/apple.html.twig` | Apple extends Login OAuth2. Check configured callback, provider credentials and sign-in state. |
| [`login-oauth2-extras`](https://github.com/trilbymedia/grav-plugin-login-oauth2-extras) | `templates/login-oauth2/providers/keycloak.html.twig` | Provider templates extend Login OAuth2. Keycloak is one example. Verify the selected provider. |
| [`maintenance`](https://github.com/getgrav/grav-plugin-maintenance) | `templates/maintenance.html.twig` | Check anonymous offline mode and trusted-user access. The optional login form comes from Login. |
| [`sitemap`](https://github.com/getgrav/grav-plugin-sitemap) | `templates/sitemap.html.twig` | Check the plugin HTML view and XML route separately. Machine-readable responses use the plugin renderer. |
| [`snipcart`](https://github.com/getgrav/grav-plugin-snipcart) | `templates/partials/snipcart_base.html.twig` | Product templates extend the base footer. Configure an account and test scripts, cart and checkout in a sandbox. |

## Special requirements

Review these before installation. Some packages have requirements outside the standard theme or require a change to the integration.

| Plugin | Setup and verification |
|---|---|
| [`api-doc-import`](https://github.com/trilbymedia/grav-plugin-api-doc-import) | The importer declares a Helios dependency. Aurora reads the same [endpoint fields](Setup.md#publish-an-api-reference) directly and can render existing pages without the importer. |
| [`ai-pro-deepseek`](https://github.com/trilbymedia/grav-plugin-ai-pro-deepseek) | This provider requires the AI Pro plugin. Review provider permissions and account configuration. |
| [`bootstrapper`](https://github.com/getgrav/grav-plugin-bootstrapper) | Loading Bootstrap alongside Tailwind can change resets, forms and layout. Review the cascade or scope conflicting assets. |
| [`guestbook`](https://github.com/getgrav/grav-plugin-guestbook) | Aurora supplies `guestbook.html.twig` with a local Alpine component for the native page parameter and messages data. Check form and moderation behaviour with the deployed plugin. |
| [`sync-hub`](https://github.com/getgrav/grav-plugin-sync-hub) | Check that the plugin package contains a server binary for your operating system. |

## Content, media and asset hooks

These packages alter content, add assets or process responses. Dependencies such as provider accounts, font libraries and scripts are specific to each plugin.

| Plugin | Setup and verification |
|---|---|
| [`ai-label`](https://github.com/trilbymedia/grav-plugin-ai-label) | Flag images using the plugin. Check media transformations separately from direct SVGs. Check the Grav requirement for `auto_stamp` in the plugin documentation. |
| [`anchors`](https://github.com/getgrav/grav-plugin-anchors) | The plugin attaches anchors to headings. Check duplicate links and IDs with Page TOC and the documentation sidebar. |
| [`assets`](https://github.com/getgrav/grav-plugin-assets) | Add assets through page metadata. Verify final CSS and script placement, including the bottom group. |
| [`cdn`](https://github.com/getgrav/grav-plugin-cdn) | Inspect rewritten paths for theme assets, subdirectory deployments and the two mode variants. |
| [`cloudflare-images`](https://github.com/trilbymedia/grav-plugin-cloudflare-images) | Check generated media URLs and fallback images. Files linked directly from the theme may bypass image transforms. |
| [`consent`](https://github.com/getgrav/grav-plugin-consent) | The plugin owns banner injection and preferences. Test before and after consent, cache behaviour and third-party embeds. |
| [`custom-css`](https://github.com/getgrav/grav-plugin-custom-css) | Inspect rule order relative to `build/css/site.css` and theme variable overrides. |
| [`featherlight`](https://github.com/getgrav/grav-plugin-featherlight) | Enable the plugin for target media. Verify lightbox activation, Escape and focus after closing. |
| [`github-markdown-alerts`](https://github.com/trilbymedia/grav-plugin-github-markdown-alerts) | Use the Markdown alert syntax and check output in both colour modes. |
| [`highlight`](https://github.com/getgrav/grav-plugin-highlight) | Choose one highlighter. Confirm script order, supported languages and code copy controls. |
| [`image-captions`](https://github.com/trilbymedia/grav-plugin-image-captions) | Test images with a title. Check for duplicate figure or caption markup in rich content. |
| [`markdown-color`](https://github.com/getgrav/grav-plugin-markdown-color) | Confirm author-selected colours stay readable in both modes and in print. |
| [`markdown-notices`](https://github.com/getgrav/grav-plugin-markdown-notices) | Review all configured notice types, nested content and heading spacing. |
| [`page-inject`](https://github.com/getgrav/grav-plugin-page-inject) | Check injected page and content fragments, heading IDs and caches on the host page. |
| [`page-toc`](https://github.com/trilbymedia/grav-plugin-page-toc) | Check heading links and use a single contents list. |
| [`prism-highlight`](https://github.com/trilbymedia/grav-plugin-prism-highlight) | Select a single highlighter. Verify theme CSS, shortcode markup and code copy controls. |
| [`shortcode-assets`](https://github.com/getgrav/grav-plugin-shortcode-assets) | Register page-specific CSS and scripts through shortcodes. Check ordering in deferred asset groups. |
| [`shortcode-media`](https://github.com/getgrav/grav-plugin-shortcode-media) | Verify embed sizing, keyboard controls and provider consent handling. |
| [`shortcode-owl-carousel`](https://github.com/getgrav/grav-plugin-shortcode-owl-carousel) | Use the plugin shortcode. Verify JS dependencies, responsive sizing and reduced-motion behaviour. |
| [`shortcode-ui`](https://github.com/getgrav/grav-plugin-shortcode-ui) | Check the specific component, especially tab focus, accordion controls and script order. |
| [`smartypants`](https://github.com/getgrav/grav-plugin-smartypants) | Review locale-specific punctuation in generated HTML, links and code spans. |
| [`youtube`](https://github.com/getgrav/grav-plugin-youtube) | Verify supported links and shortcodes, fluid sizing, captions and the consent flow. |

## Optional Twig helpers and counters

Call the helper from a trusted Twig partial or register an appropriate shortcode. Trackers can operate independently of visible counters.

| Plugin | Setup and verification |
|---|---|
| [`color-tools`](https://github.com/trilbymedia/grav-plugin-color-tools) | Use plugin colour functions in trusted Twig. Check CSS output in both modes. |
| [`file-content`](https://github.com/getgrav/grav-plugin-file-content) | Use the plugin helper in trusted templates for deliberately selected files. |
| [`filter-strings`](https://github.com/getgrav/grav-plugin-filter-strings) | Apply plugin Twig filters in custom partials. Check escaping after transformation. |
| [`github`](https://github.com/getgrav/grav-plugin-github) | Include the plugin partial where required. Check credentials, API limits and empty responses. |
| [`intl`](https://github.com/getgrav/grav-plugin-intl) | Configure the PHP intl extension. Verify dates, numbers and currencies for each active locale. |
| [`likes-ratings`](https://github.com/trilbymedia/grav-plugin-likes-ratings) | Use `likes_ratings` with stable IDs or a shortcode via Shortcode Core. Verify vote persistence and caches. |
| [`social-counters`](https://github.com/trilbymedia/grav-plugin-social-counters) | Read the plugin variables in a custom partial and handle missing or stale counts. |
| [`star-ratings`](https://github.com/getgrav/grav-plugin-star-ratings) | Call stars with a stable item ID in a trusted partial. Verify cache freshness after a vote. |
| [`twigcache`](https://github.com/getgrav/grav-plugin-twigcache) | Scope cached fragments to page, language, palette and user-visible state. Check invalidation. |
| [`views`](https://github.com/trilbymedia/grav-plugin-views) | Verify which routes are counted before adding optional counters to a custom template. |

## Services, responses and processing

These services work at the request, data, form or protocol layer. Their operation can affect the visible response even without a dedicated theme component.

| Plugin | Setup and verification |
|---|---|
| [`advanced-pagecache`](https://github.com/getgrav/grav-plugin-advanced-pagecache) | Check vary and bypass rules for language, authentication, forms and consent before caching full pages. |
| [`api`](https://github.com/getgrav/grav-plugin-api) | Uses independent API routes. Check permissions and structured responses separately from HTML. |
| [`cors`](https://github.com/getgrav/grav-plugin-cors) | Review configured origins and expected response headers on relevant routes. |
| [`custom-http-headers`](https://github.com/trilbymedia/grav-plugin-custom-http-headers) | Inspect final response headers. A content policy may affect inline theme styles, SVG animations and plugin scripts. |
| [`database`](https://github.com/getgrav/grav-plugin-database) | Configure a connection for plugins that store data independently of the theme. |
| [`database-yetisql`](https://github.com/getgrav/grav-plugin-database-yetisql) | Select this driver through Database and exercise a consuming plugin. |
| [`dns-blacklist`](https://github.com/trilbymedia/grav-plugin-dns-blacklist) | Verify form processing behaviour and displayed errors for both available and unavailable lookup services. |
| [`email`](https://github.com/getgrav/grav-plugin-email) | Use the email plugin configuration and a staging mailbox. Its mail layout is independent of page layouts. |
| [`login-ldap`](https://github.com/trilbymedia/grav-plugin-login-ldap) | Authentication is delegated to Login. Test directory access, account mapping and failed sign-in. |
| [`mailersend`](https://github.com/trilbymedia/grav-plugin-mailersend) | Verify form processing against its own configuration. Distinguish this package from the Email transport. |
| [`optimus`](https://github.com/getgrav/grav-plugin-optimus) | Confirm image processing results and plugin service limits separately from SVG delivery. |
| [`precache`](https://github.com/getgrav/grav-plugin-precache) | Review warmed URLs and repeat checks after changing page or theme settings. |
| [`random`](https://github.com/getgrav/grav-plugin-random) | Test page selection, exclusions, redirects and cache behaviour. |
| [`scheduler-webhook`](https://github.com/getgrav/grav-plugin-scheduler-webhook) | Check configuration and scheduler responses separately from page layouts. |
| [`slack-invite`](https://github.com/trilbymedia/grav-plugin-slack-invite) | Configure the required form processing action. Use an isolated test workspace for invitation checks. |
| [`sync`](https://github.com/getgrav/grav-plugin-sync) | Check authentication, subscriptions and the configured transport with a consuming plugin. |
| [`sync-mercure`](https://github.com/getgrav/grav-plugin-sync-mercure) | Confirm the Mercure server, transport settings and fallback independently from the theme. |
| [`vcard`](https://github.com/trilbymedia/grav-plugin-vcard) | Verify generated contact downloads and content type outside HTML layouts. |

## Email transports

Configure the Email plugin and the selected provider. Use a staging mailbox for delivery checks. The theme does not select or bundle a provider.

| Plugin | Setup and verification |
|---|---|
| [`email-amazon`](https://github.com/getgrav/grav-plugin-email-amazon) | Check SES region, sender verification and sandbox limits. |
| [`email-cloudflare`](https://github.com/getgrav/grav-plugin-email-cloudflare) | Check provider settings, selected delivery mode and sender domain. |
| [`email-gmail`](https://github.com/getgrav/grav-plugin-email-gmail) | Review Gmail account authorization and the sender address. |
| [`email-mailersend`](https://github.com/getgrav/grav-plugin-email-mailersend) | Check provider settings in Email and distinguish the standalone MailerSend package. |
| [`email-mailgun`](https://github.com/getgrav/grav-plugin-email-mailgun) | Check Mailgun domain and regional settings. |
| [`email-mailjet`](https://github.com/getgrav/grav-plugin-email-mailjet) | Verify Mailjet credentials and an approved sender. |
| [`email-mandrill`](https://github.com/getgrav/grav-plugin-email-mandrill) | Check transactional sender settings in the Mailchimp account. |
| [`email-ohmysmtp`](https://github.com/getgrav/grav-plugin-email-ohmysmtp) | Check provider credentials, sender identity and delivery status. |
| [`email-postmark`](https://github.com/getgrav/grav-plugin-email-postmark) | Review Postmark sender verification and provider configuration. |
| [`email-resend`](https://github.com/getgrav/grav-plugin-email-resend) | Check sending-domain verification and delivery reports. |
| [`email-sendgrid`](https://github.com/getgrav/grav-plugin-email-sendgrid) | Review sender identity and SendGrid account settings. |
| [`email-sendinblue`](https://github.com/getgrav/grav-plugin-email-sendinblue) | Confirm the account and API settings required by this transport. |
| [`email-smtp2go`](https://github.com/getgrav/grav-plugin-email-smtp2go) | Verify the approved sender and SMTP2GO account settings. |

## Administration and development

Check the relevant editor, command or admin route. These plugins do not need a dedicated public navigation entry.

| Plugin | Setup and verification |
|---|---|
| [`admin2`](https://github.com/getgrav/grav-plugin-admin2) | Uses its own administration UI and API. Check the theme blueprint, translated labels and page editor fields there. |
| [`auto-date`](https://github.com/getgrav/grav-plugin-auto-date) | Create a draft in the editor and confirm its saved date appears correctly on the article. |
| [`clockwork-web`](https://github.com/getgrav/grav-plugin-clockwork-web) | Provides a separate debugging interface. Keep staging instrumentation apart from public site behaviour. |
| [`data-manager`](https://github.com/getgrav/grav-plugin-data-manager) | Check records through the admin interface after submitting a staging form. |
| [`devtools`](https://github.com/getgrav/grav-plugin-devtools) | Generates development scaffolding. No public page integration is required. |
| [`editor-buttons`](https://github.com/getgrav/grav-plugin-editor-buttons) | Test the installed editor and generated markup with the target page type. |
| [`git-sync`](https://github.com/trilbymedia/grav-plugin-git-sync) | Review synchronized folders and rebuild generated CSS when relevant source files change. |
| [`grav-ray`](https://github.com/trilbymedia/grav-plugin-grav-ray) | A debugging integration. Inspect diagnostic output independently from template rendering. |
| [`guard-helper`](https://github.com/trilbymedia/grav-plugin-guard-helper) | Review the administration workflow and its own service configuration. |
| [`license-manager`](https://github.com/getgrav/grav-plugin-license-manager) | Manages licenses through the administration interface. It does not activate front-end integrations by itself. |
| [`problems`](https://github.com/getgrav/grav-plugin-problems) | Diagnostic and exception reports are separate from the public Error page. |
| [`quick-tray-links`](https://github.com/trilbymedia/grav-plugin-quick-tray-links) | Check configured links in the installed administration UI. |

[Back to Aurora](../README.md)
