# Configure navigation and announcements

Aurora builds the main menu from visible pages in Grav. Use `menu` in a page’s front matter to shorten its link label without changing its title. If a link already appears in the page tree, adding it to `menu_links` will list it twice.

Copy the settings you need into the active theme’s configuration file, for example `user/config/themes/aurora.yaml`. Replace the sample destinations with your own.

~~~yaml
menu_links:
  - { title: Projects, url: /projects }
secondary_links:
  - { title: Support, url: /support }
account_menu: true
social_links:
  - { title: Community, icon: home, url: 'https://example.org/community' }
announcements:
  - text: The new field guide is available.
    tone: info
    route: /docs
    descendants: true
    action: Open the guide
    url: /docs/v2
~~~

The secondary links sit above the main menu. The account control is off by default. With Grav Login active, it uses the plugin's sign-in route for guests and its login status partial for signed-in readers. Login owns account actions and access rules. Social profiles appear in the footer as absolute HTTP or HTTPS links with `rel="me"`. Choose an optional [icon](Illustrations.md) by ID.

Announcements appear in list order. Use plain text and choose `info`, `warning` or `plain` for the tone. Omit `route` to show a message across the site. Use a Grav route without a language prefix to target one page. Set `descendants: true` to include its branch. The example matches `/docs/start` and excludes `/docs-old`. Supply both `action` and `url` for a link. Set `enabled: false` to pause one notice.

For a landing page with section links in place of the main menu, see [Section navigation](Publishing.md#section-navigation).

## Extend the lists from a plugin

Subscribe to `onAuroraNavigation` in the plugin's event map. The event carries the current Grav page in `page` and the configured public links in `primary` and `secondary`. Assign the changed list back to the event. For example, add this method to the subscribing plugin.

~~~php
public function onAuroraNavigation(\RocketTheme\Toolbox\Event\Event $event): void
{
    if ($event['page']->template() === 'course') {
        $event['secondary'] = array_merge($event['secondary'], [
            ['title' => 'Course catalogue', 'url' => '/courses'],
        ]);
    }
}
~~~

Supply plain string titles and destinations. Aurora escapes labels and checks destinations before rendering. Keep account-specific controls in the login integration. A public menu can appear in cached output.

## Set up the documentation reader

Start with these defaults in your theme configuration. They show second- and third-level headings to the right of each article.

~~~yaml
docs_toc: true
docs_toc_depth: 3
docs_toc_position: right
docs_width: standard
docs_htmx: false
~~~

Aurora builds the contents list from article headings starting at H2. Choose the deepest heading from 2 to 6. The current section is highlighted as the reader scrolls. Place the list on the `right`, on the `left` or `above` the article. Set the width to `compact`, `standard` or `wide`. Set `orb.toc` to true or false on a page and its descendants. Leave it empty to [inherit the nearest choice](Extensions.md#set-visibility-for-a-section).

Aurora renders a single list on the server and keeps explicit heading IDs, including those supplied by Page TOC. Skip a heading or group with `data-no-toc`. Code examples are excluded. The reader reuses the list when the page loads and after navigation. It rebuilds the list only if the headings or links differ. If you embed another contents list in the body, disable the theme list on that page.

To share a section inside a [tab or accordion](Components.md#show-alternatives), add a Markdown heading to its content. Copy the heading’s link from the contents list and open it in a new tab. The reader expands the enclosing controls and scrolls to the heading. Recheck the link if you rename the heading.

Set `docs_htmx: true` to let HTMX replace the reading area on compatible documentation links. Aurora reuses an existing HTMX 2 installation or loads the bundled script locally. The page links work without JavaScript. External links, language changes, redirects and changes to the search scope or asset list use normal navigation. Content with forms, embedded scripts or CodeSh blocks can also trigger a full load. Back and forward navigation reload the page from Grav. Aurora stores no local history snapshots of the article.

[Manuals and editions](Versions.md) · [Setup](Setup.md) · [Back to Aurora](../README.md)
