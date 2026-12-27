# Control page elements and extend layouts

To hide a header, footer or menu, start with [page settings](#set-visibility-for-a-section). For additional links, use [navigation settings](Navigation.md). For custom markup, [extend the layout in a child theme](#extend-a-child-theme).

## Set visibility for a section

Choose **Inherit**, **Yes** or **No** in the active theme's page tab. Each setting follows the nearest explicit choice in the parent tree. An empty field inherits. In Markdown use booleans inside the `orb` block.

For a manual with a quiet reading area, add these settings to its `docs.md` page.

~~~yaml
orb:
  breadcrumbs: false
  toc: true
  footer: false
  comments:
    enabled: false
~~~

To show the footer again from a particular chapter onwards, put the following on its `chapter.md` page.

~~~yaml
orb:
  footer: true
~~~

This chapter and its articles keep the other three choices from the manual. A page-specific palette has its own [inheritance rule](Design.md).

| Page field | Effect |
| --- | --- |
| `orb.header` | Controls the whole header area, including announcements, secondary links and tools. Breadcrumbs are independent. |
| `orb.navigation` | Controls the main menu and mobile toggle. A section menu placed in the header follows this choice. The local search control also needs the main menu to supply links. |
| `orb.search` | Controls the header search button and dialog. Setting `search: 'off'` for the theme disables both everywhere. Search results remain available at the provider's route. |
| `orb.breadcrumbs` | Overrides the theme's `breadcrumbs` default. Documentation can use its own ancestor links when the Breadcrumbs plugin is absent. |
| `orb.footer` | Controls the shared footer. The theme setting `footer.enabled: false` disables the footer everywhere. |
| `orb.toc` | Overrides `docs_toc` on [documentation pages](Navigation.md#set-up-the-documentation-reader). |
| `orb.comments.enabled` | Controls comment areas rendered by the theme. The plugin and the page's own `comments` switch must also allow comments. |

Static layouts only use the footer switch. Modules use their containing page's layout. [Comments Pro](PLUGINS.md#optional-pro-plugins) can inject its own markup independently. For section-level control, use manual placement and disable automatic injection in the plugin. Documentation pages also require `comments: true` at the top level. Visibility settings only affect presentation. Configure permissions in Grav and the relevant plugin.

## Extend a child theme

Use the [navigation event](Navigation.md#extend-the-lists-from-a-plugin) for public links. For custom markup, override Twig blocks in a child theme. Keep these files in the child so updating Aurora preserves the changes.

For example, to add a support link to the header across standard layouts, create `templates/partials/base.html.twig` in the child. Use the existing page's translated menu title and URL. Replace `/support` with the route of a public page.

~~~twig
{% extends 'layouts/standard.html.twig' %}

{% block header_actions %}
  {% set support = page.find('/support') %}
  {% if support and support.published and support.routable %}
    <a href="{{ support.url|e }}">{{ support.menu|e }}</a>
  {% endif %}
{% endblock %}
~~~

To add a tool just below the documentation article, create `templates/doc.html.twig` in the child. Calling `parent()` preserves the edit link when configured.

~~~twig
{% extends 'layouts/documentation.html.twig' %}

{% block doc_tools %}
  {{ parent() }}
  <a class="orb-no-print" href="{{ root.url|e }}">{{ root.title|e }}</a>
{% endblock %}
~~~

| Block | Where it renders |
| --- | --- |
| `secondary_navigation` | Links above the main header, before the account control. |
| `primary_navigation` | Inside the existing mobile and desktop navigation element. Use a list for the links. |
| `header_actions` | Before the search, language and colour controls. |
| `before_content`, `after_content` | Immediately inside the main element, around the page body. |
| `sidebar_widgets` | Inside the shared widget area on standard pages, empty states, journals and posts. Use `parent()` to retain enabled widgets. |
| `doc_tools` | Below the documentation content and before the pager. The current manual or edition is available as `root`. |
| `footer` | The complete shared footer. For custom copy alone, use the [footer settings](Setup.md#share-a-footer-across-layouts). |

Aurora imports the header and widget partials as Twig block traits. Overriding a block preserves the surrounding visibility checks. A replacement for either entire partial must keep its block structure. Static pages extend the document layout directly and skip the standard page blocks.

Run `php bin/grav clearcache` after adding templates. Test the parent page, an inheriting child and a child with explicit choices. From an Aurora source checkout, run `php dev/tests/layouts.php /path/to/grav` for the built-in overrides. Append `--child` to test the installed child theme.

[Setup](Setup.md) · [Navigation](Navigation.md) · [Back to Aurora](../README.md)
