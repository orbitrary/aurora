<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Grav;
use Grav\Common\Page\Interfaces\PageInterface;
use RocketTheme\Toolbox\Event\Event;

/** Public links only. The login plugin owns user-specific controls and nonces. */
final class Navigation
{
    public function __construct(private readonly Grav $grav)
    {
    }

    /**
     * Plugins may extend either list via onAuroraNavigation. The template checks
     * destinations with orb_url and escapes titles, including plugin contributions.
     * @param array<array-key, mixed>|null $primary
     * @param array<array-key, mixed>|null $secondary
     * @return array<string, list<array{title: string, url: string}>>
     */
    public function links(PageInterface $page, ?array $primary, ?array $secondary): array
    {
        $event = new Event(['page' => $page, 'primary' => $primary ?? [], 'secondary' => $secondary ?? []]);
        $this->grav->fireEvent('onAuroraNavigation', $event);
        $menus = ['primary' => [], 'secondary' => []];
        foreach (array_keys($menus) as $position) {
            foreach ((array)$event[$position] as $entry) {
                if (is_array($entry) && is_string($entry['title'] ?? null) && is_string($entry['url'] ?? null)) {
                    $menus[$position][] = ['title' => trim($entry['title']), 'url' => trim($entry['url'])];
                }
            }
        }
        return $menus;
    }

    /**
     * A virtual search page has no translated file. Rebuild the provider route
     * and retain only the search term and documentation scope across languages.
     * @return array<string, string>
     */
    public function searchLanguages(): array
    {
        $language = $this->grav['language'];
        $uri = $this->grav['uri'];
        $route = $this->grav['config']->get('plugins.simplesearch.route');
        if (!$route || $route === '@self') {
            $route = $uri->path();
        }
        $params = ['query' => $uri->param('query') ?: $uri->query('query'), 'orb_scope' => $uri->query('orb_scope')];
        $query = http_build_query(array_filter($params, 'is_string'), '', '&', PHP_QUERY_RFC3986);
        $base = rtrim((string)$this->grav['base_url'], '/');
        $suffix = '/' . ltrim((string)$route, '/') . ($query === '' ? '' : '?' . $query);
        $urls = [];
        foreach ($language->getLanguages() as $code) {
            $prefix = $language->getLanguageURLPrefix($code);
            if ($prefix === '' && $language->getActive() !== $code && $language->enabled()) {
                // An explicit switch to the default language must override a stored session language.
                $prefix = '/' . $code;
            }
            $urls[$code] = $base . $prefix . $suffix;
        }
        return $urls;
    }
}
